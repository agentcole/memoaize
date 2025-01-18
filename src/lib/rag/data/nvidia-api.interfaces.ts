export interface NvidiaApiDoc {
  doc: Doc;
  hideTOC: boolean;
  loginUrl: string;
  meta: Meta;
  oasDefinition: OasDefinition;
  oasPublicUrl: string;
  oauth: boolean;
  rdmd: Rdmd;
  suggestedEdits: boolean;
}

export interface Doc {
  metadata: Metadata;
  api: Api;
  next: Next;
  algolia: Algolia;
  title: string;
  icon: string;
  updates: any[];
  type: string;
  slug: string;
  excerpt: string;
  body: string;
  order: number;
  isReference: boolean;
  deprecated: boolean;
  hidden: boolean;
  sync_unique: string;
  link_url: string;
  link_external: boolean;
  reusableContent: any[];
  previousSlug: string;
  slugUpdatedAt: string;
  revision: number;
  _id: string;
  category: Category;
  createdAt: string;
  updatedAt: string;
  version: Version;
  project: string;
  lastUpdatedHash: string;
  __v: number;
  user: string;
  parentDoc: any;
  isApi: boolean;
  tutorials: any[];
  id: string;
}

export interface Metadata {
  image: any[];
  title: string;
  description: string;
  keywords: string;
  robots: string;
}

export interface Api {
  method: string;
  url: string;
  auth: string;
  params: any[];
  apiSetting: string;
}

export interface Next {
  description: string;
  pages: any[];
}

export interface Algolia {
  recordCount: number;
  publishPending: boolean;
  translationFailure: boolean;
  updatedAt: string;
}

export interface Category {
  title: string;
  slug: string;
  order: number;
  reference: boolean;
  _id: string;
  project: string;
  version: string;
  createdAt: string;
  __v: number;
  type: string;
  id: string;
}

export interface Version {
  version: string;
  version_clean: string;
  codename: string;
  is_stable: boolean;
  is_beta: boolean;
  is_hidden: boolean;
  is_deprecated: boolean;
  categories: string[];
  _id: string;
  project: string;
  releaseDate: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface Meta {
  slug: string;
  type: string;
  parent: any;
  image: any[];
  title: string;
  metaTitle: string;
  description: string;
  keywords: string;
  robots: string;
  _id: string;
  hidden: boolean;
}

export interface OasDefinition {
  openapi: string;
  info: Info;
  servers: Server[];
  paths: Paths;
  security: Security[];
  components: Components;
  "x-readme": XReadme;
  _id: string;
}

export interface Info {
  title: string;
  description: string;
  version: string;
  termsOfService: string;
  contact: Contact;
  license: License;
}

export interface Contact {
  name: string;
  url: string;
}

export interface License {
  name: string;
  url: string;
}

export interface Server {
  url: string;
}

export interface Paths {
  "/chat/completions": ChatCompletions;
}

export interface ChatCompletions {
  post: Post;
}

export interface Post {
  operationId: string;
  tags: string[];
  summary: string;
  description: string;
  requestBody: RequestBody;
  responses: Responses;
  "x-nvai-meta": XNvaiMeta;
}

export interface RequestBody {
  content: Content;
  required: boolean;
}

export interface Content {
  "application/json": ApplicationJson;
}

export interface ApplicationJson {
  schema: Schema;
}

export interface Schema {
  $ref: string;
}

export interface Responses {
  "200": N200;
  "402": N402;
  "422": N422;
}

export interface N200 {
  description: string;
  content: Content2;
}

export interface Content2 {
  "application/json": ApplicationJson2;
}

export interface ApplicationJson2 {
  schema: Schema2;
}

export interface Schema2 {
  $ref: string;
}

export interface N402 {
  description: string;
  content: Content3;
}

export interface Content3 {
  "application/json": ApplicationJson3;
}

export interface ApplicationJson3 {
  schema: Schema3;
}

export interface Schema3 {
  $ref: string;
}

export interface N422 {
  description: string;
  content: Content4;
}

export interface Content4 {
  "application/json": ApplicationJson4;
}

export interface ApplicationJson4 {
  schema: Schema4;
}

export interface Schema4 {
  $ref: string;
}

export interface XNvaiMeta {
  name: string;
  returns: string;
  path: string;
  examples: Example[];
  templates: Template[];
}

export interface Example {
  name: string;
  input: Input;
  output: Output;
  requestJson: string;
  responseJson: string;
}

export interface Input {
  text: string;
}

export interface Output {
  code: string;
}

export interface Template {
  title: string;
  requestEjs: RequestEjs;
  response: string;
}

export interface RequestEjs {
  python: string;
  "node.js": string;
  curl: string;
}

export interface Security {
  Token: any[];
}

export interface Components {
  securitySchemes: SecuritySchemes;
  schemas: Schemas;
}

export interface SecuritySchemes {
  Token: Token;
}

export interface Token {
  type: string;
  scheme: string;
}

export interface Schemas {
  ChatCompletionRequest: ChatCompletionRequest;
  ChatCompletionResponse: ChatCompletionResponse;
  ChatCompletionResponseChoice: ChatCompletionResponseChoice;
  ChatMessage: ChatMessage;
  HTTPValidationError: HttpvalidationError;
  PaymentRequiredError: PaymentRequiredError;
  UsageInfo: UsageInfo;
  ValidationError: ValidationError;
}

export interface ChatCompletionRequest {
  properties: Properties;
  additionalProperties: boolean;
  type: string;
  required: string[];
  title: string;
  description: string;
}

export interface Properties {
  model: Model;
  max_tokens: MaxTokens;
  stream: Stream;
  temperature: Temperature;
  top_p: TopP;
  stop: Stop;
  frequency_penalty: FrequencyPenalty;
  presence_penalty: PresencePenalty;
  seed: Seed;
  messages: Messages;
}

export interface Model {
  type: string;
  title: string;
  default: string;
}

export interface MaxTokens {
  type: string;
  minimum: number;
  title: string;
  description: string;
  default: number;
}

export interface Stream {
  type: string;
  title: string;
  description: string;
  default: boolean;
}

export interface Temperature {
  type: string;
  maximum: number;
  minimum: number;
  title: string;
  description: string;
  default: number;
}

export interface TopP {
  type: string;
  maximum: number;
  minimum: number;
  title: string;
  description: string;
  default: number;
}

export interface Stop {
  anyOf: AnyOf[];
  title: string;
  description: string;
  examples: any[];
}

export interface AnyOf {
  items?: Items;
  type: string;
}

export interface Items {
  type: string;
}

export interface FrequencyPenalty {
  type: string;
  maximum: number;
  minimum: number;
  default: number;
  title: string;
  description: string;
}

export interface PresencePenalty {
  type: string;
  maximum: number;
  minimum: number;
  default: number;
  title: string;
  description: string;
}

export interface Seed {
  type: string;
  title: string;
  description: string;
  default: number;
}

export interface Messages {
  anyOf: AnyOf2[];
  title: string;
  description: string;
  maxItems: number;
}

export interface AnyOf2 {
  type: string;
  items?: Items2;
}

export interface Items2 {
  additionalProperties: AdditionalProperties;
  type: string;
}

export interface AdditionalProperties {
  type: string;
}

export interface ChatCompletionResponse {
  properties: Properties2;
  type: string;
  required: string[];
  title: string;
}

export interface Properties2 {
  id: Id;
  object: ObjectX;
  created: Created;
  model: Model2;
  choices: Choices;
  usage: Usage;
}

export interface Id {
  type: string;
  title: string;
  description: string;
}

export interface ObjectX {
  type: string;
  title: string;
  default: string;
}

export interface Created {
  type: string;
  title: string;
}

export interface Model2 {
  type: string;
  title: string;
  example: string;
}

export interface Choices {
  items: Items3;
  type: string;
  title: string;
  description: string;
}

export interface Items3 {
  $ref: string;
}

export interface Usage {
  $ref: string;
  description: string;
}

export interface ChatCompletionResponseChoice {
  properties: Properties3;
  type: string;
  required: string[];
  title: string;
}

export interface Properties3 {
  index: Index;
  message: Message;
  finish_reason: FinishReason;
}

export interface Index {
  type: string;
  title: string;
  description: string;
}

export interface Message {
  $ref: string;
  description: string;
}

export interface FinishReason {
  anyOf: AnyOf3[];
  title: string;
  description: string;
}

export interface AnyOf3 {
  type: string;
  enum?: string[];
}

export interface ChatMessage {
  properties: Properties4;
  type: string;
  required: string[];
  title: string;
}

export interface Properties4 {
  role: Role;
  content: Content5;
}

export interface Role {
  type: string;
  title: string;
  description: string;
}

export interface Content5 {
  type: string;
  title: string;
  description: string;
}

export interface HttpvalidationError {
  properties: Properties5;
  type: string;
  title: string;
}

export interface Properties5 {
  detail: Detail;
}

export interface Detail {
  items: Items4;
  type: string;
  title: string;
  description: string;
}

export interface Items4 {
  $ref: string;
}

export interface PaymentRequiredError {
  properties: Properties6;
  type: string;
  title: string;
}

export interface Properties6 {
  detail: Detail2;
}

export interface Detail2 {
  type: string;
  description: string;
  example: string;
}

export interface UsageInfo {
  properties: Properties7;
  type: string;
  title: string;
}

export interface Properties7 {
  prompt_tokens: PromptTokens;
  total_tokens: TotalTokens;
  completion_tokens: CompletionTokens;
}

export interface PromptTokens {
  type: string;
  title: string;
  description: string;
  default: number;
}

export interface TotalTokens {
  type: string;
  title: string;
  description: string;
  default: number;
}

export interface CompletionTokens {
  anyOf: AnyOf4[];
  title: string;
  description: string;
  default: number;
}

export interface AnyOf4 {
  type: string;
}

export interface ValidationError {
  properties: Properties8;
  type: string;
  required: string[];
  title: string;
}

export interface Properties8 {
  loc: Loc;
  msg: Msg;
  type: Type;
}

export interface Loc {
  items: Items5;
  type: string;
  title: string;
}

export interface Items5 {
  anyOf: AnyOf5[];
}

export interface AnyOf5 {
  type: string;
}

export interface Msg {
  type: string;
  title: string;
  description: string;
}

export interface Type {
  type: string;
  title: string;
  description: string;
}

export interface XReadme {
  "explorer-enabled": boolean;
  "proxy-enabled": boolean;
}

export interface Rdmd {
  opts: Opts;
}

export interface Opts {
  alwaysThrow: boolean;
  compatibilityMode: boolean;
  copyButtons: boolean;
  correctnewlines: boolean;
  markdownOptions: MarkdownOptions;
  normalize: boolean;
  lazyImages: boolean;
  reusableContent: ReusableContent;
  safeMode: boolean;
  settings: Settings;
  theme: string;
  mdx: boolean;
}

export interface MarkdownOptions {
  fences: boolean;
  commonmark: boolean;
  gfm: boolean;
  ruleSpaces: boolean;
  listItemIndent: string;
  spacedTable: boolean;
  paddedTable: boolean;
}

export interface ReusableContent {
  tags: any;
  wrap: boolean;
}

export interface Settings {
  position: boolean;
}
