'use client'

import { useCallback, useMemo, useReducer } from 'react'
import {
  buildChatTree,
  resolveBotText,
  type ChatChoice,
  type ChatNode,
  type ChatNodeId,
  type CollectedAnswers,
  type ContactInfo,
} from './conversation-tree'
import type { ChatbotContentData } from './getChatbotContent'
import { submitChatbotLeadAction } from '@/app/actions/leads'
import { submitChatbotMessageAction } from '@/app/actions/chatbotMessages'
import type { QuoteFormData } from '@/lib/validation/devis'

export interface ChatMessage {
  id: string
  role: 'bot' | 'user'
  text: string
}

export interface ChatState {
  currentNodeId: ChatNodeId
  messages: ChatMessage[]
  answers: CollectedAnswers
  submitStatus: 'idle' | 'pending' | 'success' | 'error'
  submitError?: string
}

type ChatAction =
  | { type: 'CHOOSE'; choice: ChatChoice }
  | { type: 'SUBMIT_TEXT'; value: string }
  | { type: 'SKIP_TEXT' }
  | { type: 'GOTO'; nodeId: ChatNodeId }
  | { type: 'SUBMIT_START' }
  | { type: 'SUBMIT_SUCCESS' }
  | { type: 'SUBMIT_ERROR'; error: string }
  | { type: 'RESET' }

let messageCounter = 0
function nextMessageId() {
  messageCounter += 1
  return `msg-${messageCounter}`
}

function enterNode(state: ChatState, nodeId: ChatNodeId, tree: Record<ChatNodeId, ChatNode>, contact: ContactInfo): ChatState {
  const node = tree[nodeId]
  const botMessage: ChatMessage = { id: nextMessageId(), role: 'bot', text: resolveBotText(node, state.answers, contact) }
  return { ...state, currentNodeId: nodeId, messages: [...state.messages, botMessage] }
}

function createInitialState(tree: Record<ChatNodeId, ChatNode>, contact: ContactInfo): ChatState {
  const base: ChatState = { currentNodeId: 'welcome', messages: [], answers: {}, submitStatus: 'idle' }
  return enterNode(base, 'welcome', tree, contact)
}

function makeChatReducer(tree: Record<ChatNodeId, ChatNode>, contact: ContactInfo) {
  return function chatReducer(state: ChatState, action: ChatAction): ChatState {
    switch (action.type) {
      case 'CHOOSE': {
        const userMessage: ChatMessage = { id: nextMessageId(), role: 'user', text: action.choice.label }
        const answers = action.choice.collect ? { ...state.answers, ...action.choice.collect } : state.answers
        const next: ChatState = { ...state, messages: [...state.messages, userMessage], answers }
        return enterNode(next, action.choice.next, tree, contact)
      }
      case 'SUBMIT_TEXT': {
        const node = tree[state.currentNodeId]
        if (node.kind !== 'freeText' || !node.freeText) return state
        const userMessage: ChatMessage = { id: nextMessageId(), role: 'user', text: action.value }
        const answers = { ...state.answers, [node.freeText.field]: action.value }
        const next: ChatState = { ...state, messages: [...state.messages, userMessage], answers }
        return enterNode(next, node.freeText.next, tree, contact)
      }
      case 'SKIP_TEXT': {
        const node = tree[state.currentNodeId]
        if (node.kind !== 'freeText' || !node.freeText) return state
        const userMessage: ChatMessage = { id: nextMessageId(), role: 'user', text: '(Étape passée)' }
        const next: ChatState = { ...state, messages: [...state.messages, userMessage] }
        return enterNode(next, node.freeText.next, tree, contact)
      }
      case 'GOTO':
        return enterNode(state, action.nodeId, tree, contact)
      case 'SUBMIT_START':
        return { ...state, submitStatus: 'pending', submitError: undefined }
      case 'SUBMIT_SUCCESS':
        return { ...state, submitStatus: 'success' }
      case 'SUBMIT_ERROR':
        return { ...state, submitStatus: 'error', submitError: action.error }
      case 'RESET':
        return createInitialState(tree, contact)
      default:
        return state
    }
  }
}

function buildQuoteFormData(answers: CollectedAnswers): QuoteFormData {
  const descriptionParts = [
    answers.budgetLabel ? `Budget indicatif : ${answers.budgetLabel}` : null,
    answers.description?.trim() ? answers.description.trim() : null,
  ].filter((part): part is string => Boolean(part))

  return {
    projectType: answers.projectType ?? 'renovation',
    clientType: answers.clientType ?? 'particulier',
    description: descriptionParts.length > 0 ? descriptionParts.join('\n\n') : 'Demande transmise via le chatbot du site GIC BTP.',
    approximateSurface: answers.approximateSurface ? Number(answers.approximateSurface) : undefined,
    location: answers.location ?? '',
    desiredDeadline: answers.desiredDeadline ?? 'medium',
    name: answers.name ?? '',
    email: answers.email ?? '',
    phone: answers.phone ?? '',
    gdprConsent: answers.gdprConsent === true,
    faxNumber: '',
  }
}

export function useChatConversation(contact: ContactInfo, content: ChatbotContentData) {
  const tree = useMemo(() => buildChatTree(content), [content])
  const reducer = useMemo(() => makeChatReducer(tree, contact), [tree, contact.telephone, contact.email, contact.openingHours])
  const [state, dispatch] = useReducer(reducer, undefined, () => createInitialState(tree, contact))

  const currentNode = tree[state.currentNodeId]

  const choose = useCallback((choice: ChatChoice) => dispatch({ type: 'CHOOSE', choice }), [])
  const submitText = useCallback((value: string) => dispatch({ type: 'SUBMIT_TEXT', value }), [])
  const skipText = useCallback(() => dispatch({ type: 'SKIP_TEXT' }), [])
  const goto = useCallback((nodeId: ChatNodeId) => dispatch({ type: 'GOTO', nodeId }), [])
  const reset = useCallback(() => dispatch({ type: 'RESET' }), [])

  const submitLead = useCallback(async () => {
    dispatch({ type: 'SUBMIT_START' })
    try {
      const payload = buildQuoteFormData(state.answers)
      const response = await submitChatbotLeadAction(payload)
      if (response.success) {
        dispatch({ type: 'SUBMIT_SUCCESS' })
      } else {
        dispatch({ type: 'SUBMIT_ERROR', error: response.error || 'Une erreur est survenue.' })
      }
    } catch {
      dispatch({ type: 'SUBMIT_ERROR', error: 'Erreur réseau. Veuillez réessayer.' })
    }
  }, [state.answers])

  const submitCustomQuestion = useCallback(async () => {
    dispatch({ type: 'SUBMIT_START' })
    try {
      const response = await submitChatbotMessageAction({
        question: state.answers.customQuestion ?? '',
        email: state.answers.customEmail ?? '',
      })
      if (response.success) {
        dispatch({ type: 'SUBMIT_SUCCESS' })
      } else {
        dispatch({ type: 'SUBMIT_ERROR', error: response.error || 'Une erreur est survenue.' })
      }
    } catch {
      dispatch({ type: 'SUBMIT_ERROR', error: 'Erreur réseau. Veuillez réessayer.' })
    }
  }, [state.answers.customQuestion, state.answers.customEmail])

  return { state, currentNode, choose, submitText, skipText, goto, reset, submitLead, submitCustomQuestion }
}

export type UseChatConversation = ReturnType<typeof useChatConversation>
