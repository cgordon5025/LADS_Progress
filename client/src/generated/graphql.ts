import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
};

export type Character = {
  __typename?: 'Character';
  age?: Maybe<Scalars['Int']['output']>;
  birthDay?: Maybe<Scalars['Int']['output']>;
  birthMonth?: Maybe<Scalars['Int']['output']>;
  createdAt?: Maybe<Scalars['String']['output']>;
  evol?: Maybe<Scalars['String']['output']>;
  height?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  job?: Maybe<Scalars['String']['output']>;
  name: Scalars['String']['output'];
  sign?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['String']['output']>;
};

export type File = {
  __typename?: 'File';
  createdAt?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  mimeType?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  path?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['String']['output']>;
  url?: Maybe<Scalars['String']['output']>;
};

export type Memory = {
  __typename?: 'Memory';
  bannerName?: Maybe<Scalars['String']['output']>;
  bannerType?: Maybe<Scalars['String']['output']>;
  character_id?: Maybe<Scalars['ID']['output']>;
  createdAt?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  placement?: Maybe<Scalars['String']['output']>;
  rarity?: Maybe<Scalars['Int']['output']>;
  stellactrum?: Maybe<Scalars['String']['output']>;
  talent?: Maybe<Scalars['String']['output']>;
  thumbnail?: Maybe<File>;
  thumbnail_id?: Maybe<Scalars['ID']['output']>;
  updatedAt?: Maybe<Scalars['String']['output']>;
  video?: Maybe<File>;
  video_id?: Maybe<Scalars['ID']['output']>;
};

export type Mutation = {
  __typename?: 'Mutation';
  _empty?: Maybe<Scalars['String']['output']>;
  acquireUserMemory: UserMemory;
  levelUpUserMemory: UserMemory;
};


export type MutationAcquireUserMemoryArgs = {
  memory_id: Scalars['ID']['input'];
  user_id: Scalars['ID']['input'];
};


export type MutationLevelUpUserMemoryArgs = {
  ascension?: InputMaybe<Scalars['Int']['input']>;
  id: Scalars['ID']['input'];
  level?: InputMaybe<Scalars['Int']['input']>;
  rank?: InputMaybe<Scalars['Int']['input']>;
};

export type Query = {
  __typename?: 'Query';
  _empty?: Maybe<Scalars['String']['output']>;
  getCharacter?: Maybe<Character>;
  getCharacters: Array<Character>;
  getFile?: Maybe<File>;
  getFiles: Array<File>;
  getMemories: Array<Memory>;
  getMemoryById?: Maybe<Memory>;
  getUserMemories: Array<UserMemory>;
  getUserMemory?: Maybe<UserMemory>;
};


export type QueryGetCharacterArgs = {
  id: Scalars['ID']['input'];
};


export type QueryGetFileArgs = {
  id: Scalars['ID']['input'];
};


export type QueryGetMemoryByIdArgs = {
  id: Scalars['ID']['input'];
};


export type QueryGetUserMemoriesArgs = {
  userId: Scalars['ID']['input'];
};


export type QueryGetUserMemoryArgs = {
  id: Scalars['ID']['input'];
};

export type UserMemory = {
  __typename?: 'userMemory';
  acquired?: Maybe<Scalars['Boolean']['output']>;
  ascension?: Maybe<Scalars['Int']['output']>;
  createdAt?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  level?: Maybe<Scalars['Int']['output']>;
  memory_id: Scalars['ID']['output'];
  rank?: Maybe<Scalars['Int']['output']>;
  updatedAt?: Maybe<Scalars['String']['output']>;
  user_id?: Maybe<Scalars['ID']['output']>;
};

/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type GetMemoriesQueryVariables = Exact<{ [key: string]: never; }>;


export type GetMemoriesQuery = { getMemories: Array<{ id: string, name: string, stellactrum: string | null, placement: string | null, rarity: number | null, thumbnail_id: string | null, character_id: string | null }> };


export const GetMemoriesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"getMemories"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getMemories"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"stellactrum"}},{"kind":"Field","name":{"kind":"Name","value":"placement"}},{"kind":"Field","name":{"kind":"Name","value":"rarity"}},{"kind":"Field","name":{"kind":"Name","value":"thumbnail_id"}},{"kind":"Field","name":{"kind":"Name","value":"character_id"}}]}}]}}]} as unknown as DocumentNode<GetMemoriesQuery, GetMemoriesQueryVariables>;