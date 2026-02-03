import {
  createEndpointGroup,
  param,
  multiParam,
} from '@/utils/helpers/endpoint-builder'
import { BASE_PATHS } from './base-paths'

export const ENDPOINTS = {
  AUTH: createEndpointGroup(BASE_PATHS.AUTH, {
    SIGN_IN: '/login',
    SIGN_UP: '/register',
    FORGOT_PASSWORD: '/forgot-password',
    RESET_PASSWORD: '/reset-password',
    REFRESH_TOKEN: '/refresh',
    CHANGE_PASSWORD: '/change-password',
  }),
  WEBSITES: createEndpointGroup(BASE_PATHS.WEBSITES, {
    GET_WEBSITES: '/',
    GET_WEBSITE: (websiteUuid: string | number) => `/${websiteUuid}`,
    CREATE_WEBSITE: '/',
    UPDATE_WEBSITE: (websiteUuid: string | number) => `/${websiteUuid}`,
    DELETE_WEBSITE: (websiteUuid: string | number) => `/${websiteUuid}`,
    REGENERATE_WEBSITE_API_KEY: (websiteUuid: string | number) => `/${websiteUuid}/regenerate-api-key`,
  }),
  CAMPAIGNS: createEndpointGroup(BASE_PATHS.CAMPAIGNS, {
    GET_CAMPAIGNS: '/',
    CREATE_CAMPAIGN: '/',
    GET_CAMPAIGN: param('/{campaign_uuid}'),
    UPDATE_CAMPAIGN: (campaignUuid: string | number) => `/${campaignUuid}`,
    DELETE_CAMPAIGN: (campaignUuid: string | number) => `/${campaignUuid}`,
  }),
  ADVERTISERS: createEndpointGroup(BASE_PATHS.ADVERTISER, {
    GET_ADVERTISERS_DASHBOARD: '/dashboard',
    CREATE_ADVERTISER: '/websites',
    GET_ADVERTISER_WEBSITES: '/websites',
    GET_ADVERTISER: param('/{website_uuid}'),
    UPDATE_ADVERTISER: param('/{website_uuid}'),
    DELETE_ADVERTISER: param('/{website_uuid}'),
  }),
  EVENTS: createEndpointGroup(BASE_PATHS.EVENTS, {
    GET_EVENTS: '/',
    GET_EVENT: param('/{event_uuid}'),
  }),
  USERS: createEndpointGroup(BASE_PATHS.USERS, {
    GET_USERS: '/',
    GET_ME: '/me',
    GET_USER: param('/{user_id}'),
    UPDATE_USER: '/me',
    DELETE_USER: param('/{user_id}'),
  }),
  SUPER_ADMIN: createEndpointGroup(BASE_PATHS.SUPER_ADMIN, {
    GET_SUPER_ADMIN: '',
    GET_USERS: '/users',
    GET_CAMPAIGNS: '/campaigns',
    GET_WEBSITES: '/websites',
  }),
  AFFILIATES: createEndpointGroup(BASE_PATHS.AFFILIATES, {
    GET_AVAILABLE_CAMPAIGNS: '/campaigns',
    JOIN_CAMPAIGN: multiParam('/campaigns/{0}/join'),
    LEAVE_CAMPAIGN: multiParam('/campaigns/{0}/leave'),
    GET_AFFILIATE_DASHBOARD: '/dashboard',
    GET_AFFILIATE_TOTAL_REWARDS: '/rewards/total',
    GET_AFFILIATE_REWARDS_PAID: '/rewards/paid',
    GET_AFFILIATE_REWARDS_PENDING: '/rewards/pending',
    GET_MY_CAMPAIGNS: '/campaigns/my-active',
  }),
  EVENT_TYPES: createEndpointGroup(BASE_PATHS.EVENT_TYPES, {
    GET_EVENT_TYPES: '',
    CREATE_EVENT_TYPE: '',
    GET_EVENT_TYPE: param('/{event_type_id}'),
    UPDATE_EVENT_TYPE: param('/{event_type_id}'),
    DELETE_EVENT_TYPE: param('/{event_type_id}'),
    GET_EVENT_TYPE_EVENTS: param('/{event_type_id}/events'),
  }),
} as const
