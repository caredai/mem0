import { z } from 'zod';
import { QdrantClient } from '@qdrant/js-client-rest';
import { VectorStore as VectorStore$1 } from '@langchain/core/vectorstores';

interface MultiModalMessages {
    type: "image_url";
    image_url: {
        url: string;
    };
}
interface Message {
    role: string;
    content: string | MultiModalMessages;
}
interface EmbeddingConfig {
    apiKey?: string;
    model?: string | any;
    url?: string;
    embeddingDims?: number;
    modelProperties?: Record<string, any>;
}
interface VectorStoreConfig {
    collectionName?: string;
    dimension?: number;
    client?: any;
    instance?: any;
    [key: string]: any;
}
interface HistoryStoreConfig {
    provider: string;
    config: {
        historyDbPath?: string;
        supabaseUrl?: string;
        supabaseKey?: string;
        tableName?: string;
    };
}
interface LLMConfig {
    provider?: string;
    baseURL?: string;
    config?: Record<string, any>;
    apiKey?: string;
    model?: string | any;
    modelProperties?: Record<string, any>;
}
interface Neo4jConfig {
    url: string;
    username: string;
    password: string;
}
interface GraphStoreConfig {
    provider: string;
    config: Neo4jConfig;
    llm?: LLMConfig;
    customPrompt?: string;
}
interface MemoryConfig {
    version?: string;
    embedder: {
        provider: string;
        config: EmbeddingConfig;
    };
    vectorStore: {
        provider: string;
        config: VectorStoreConfig;
    };
    llm: {
        provider: string;
        config: LLMConfig;
    };
    historyStore?: HistoryStoreConfig;
    disableHistory?: boolean;
    historyDbPath?: string;
    customPrompt?: string;
    graphStore?: GraphStoreConfig;
    enableGraph?: boolean;
}
interface MemoryItem {
    id: string;
    memory: string;
    hash?: string;
    createdAt?: string;
    updatedAt?: string;
    score?: number;
    metadata?: Record<string, any>;
}
interface SearchFilters {
    userId?: string;
    agentId?: string;
    runId?: string;
    [key: string]: any;
}
interface SearchResult {
    results: MemoryItem[];
    relations?: any[];
}
interface VectorStoreResult {
    id: string;
    payload: Record<string, any>;
    score?: number;
}
declare const MemoryConfigSchema: z.ZodObject<{
    version: z.ZodOptional<z.ZodString>;
    embedder: z.ZodObject<{
        provider: z.ZodString;
        config: z.ZodObject<{
            modelProperties: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
            apiKey: z.ZodOptional<z.ZodString>;
            model: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodAny]>>;
            baseURL: z.ZodOptional<z.ZodString>;
            embeddingDims: z.ZodOptional<z.ZodNumber>;
            url: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            modelProperties?: Record<string, any> | undefined;
            apiKey?: string | undefined;
            model?: any;
            baseURL?: string | undefined;
            embeddingDims?: number | undefined;
            url?: string | undefined;
        }, {
            modelProperties?: Record<string, any> | undefined;
            apiKey?: string | undefined;
            model?: any;
            baseURL?: string | undefined;
            embeddingDims?: number | undefined;
            url?: string | undefined;
        }>;
    }, "strip", z.ZodTypeAny, {
        provider: string;
        config: {
            modelProperties?: Record<string, any> | undefined;
            apiKey?: string | undefined;
            model?: any;
            baseURL?: string | undefined;
            embeddingDims?: number | undefined;
            url?: string | undefined;
        };
    }, {
        provider: string;
        config: {
            modelProperties?: Record<string, any> | undefined;
            apiKey?: string | undefined;
            model?: any;
            baseURL?: string | undefined;
            embeddingDims?: number | undefined;
            url?: string | undefined;
        };
    }>;
    vectorStore: z.ZodObject<{
        provider: z.ZodString;
        config: z.ZodObject<{
            collectionName: z.ZodOptional<z.ZodString>;
            dimension: z.ZodOptional<z.ZodNumber>;
            client: z.ZodOptional<z.ZodAny>;
        }, "passthrough", z.ZodTypeAny, z.objectOutputType<{
            collectionName: z.ZodOptional<z.ZodString>;
            dimension: z.ZodOptional<z.ZodNumber>;
            client: z.ZodOptional<z.ZodAny>;
        }, z.ZodTypeAny, "passthrough">, z.objectInputType<{
            collectionName: z.ZodOptional<z.ZodString>;
            dimension: z.ZodOptional<z.ZodNumber>;
            client: z.ZodOptional<z.ZodAny>;
        }, z.ZodTypeAny, "passthrough">>;
    }, "strip", z.ZodTypeAny, {
        provider: string;
        config: {
            collectionName?: string | undefined;
            dimension?: number | undefined;
            client?: any;
        } & {
            [k: string]: unknown;
        };
    }, {
        provider: string;
        config: {
            collectionName?: string | undefined;
            dimension?: number | undefined;
            client?: any;
        } & {
            [k: string]: unknown;
        };
    }>;
    llm: z.ZodObject<{
        provider: z.ZodString;
        config: z.ZodObject<{
            apiKey: z.ZodOptional<z.ZodString>;
            model: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodAny]>>;
            modelProperties: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
            baseURL: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            modelProperties?: Record<string, any> | undefined;
            apiKey?: string | undefined;
            model?: any;
            baseURL?: string | undefined;
        }, {
            modelProperties?: Record<string, any> | undefined;
            apiKey?: string | undefined;
            model?: any;
            baseURL?: string | undefined;
        }>;
    }, "strip", z.ZodTypeAny, {
        provider: string;
        config: {
            modelProperties?: Record<string, any> | undefined;
            apiKey?: string | undefined;
            model?: any;
            baseURL?: string | undefined;
        };
    }, {
        provider: string;
        config: {
            modelProperties?: Record<string, any> | undefined;
            apiKey?: string | undefined;
            model?: any;
            baseURL?: string | undefined;
        };
    }>;
    historyDbPath: z.ZodOptional<z.ZodString>;
    customPrompt: z.ZodOptional<z.ZodString>;
    enableGraph: z.ZodOptional<z.ZodBoolean>;
    graphStore: z.ZodOptional<z.ZodObject<{
        provider: z.ZodString;
        config: z.ZodObject<{
            url: z.ZodString;
            username: z.ZodString;
            password: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            url: string;
            username: string;
            password: string;
        }, {
            url: string;
            username: string;
            password: string;
        }>;
        llm: z.ZodOptional<z.ZodObject<{
            provider: z.ZodString;
            config: z.ZodRecord<z.ZodString, z.ZodAny>;
        }, "strip", z.ZodTypeAny, {
            provider: string;
            config: Record<string, any>;
        }, {
            provider: string;
            config: Record<string, any>;
        }>>;
        customPrompt: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        provider: string;
        config: {
            url: string;
            username: string;
            password: string;
        };
        llm?: {
            provider: string;
            config: Record<string, any>;
        } | undefined;
        customPrompt?: string | undefined;
    }, {
        provider: string;
        config: {
            url: string;
            username: string;
            password: string;
        };
        llm?: {
            provider: string;
            config: Record<string, any>;
        } | undefined;
        customPrompt?: string | undefined;
    }>>;
    historyStore: z.ZodOptional<z.ZodObject<{
        provider: z.ZodString;
        config: z.ZodRecord<z.ZodString, z.ZodAny>;
    }, "strip", z.ZodTypeAny, {
        provider: string;
        config: Record<string, any>;
    }, {
        provider: string;
        config: Record<string, any>;
    }>>;
    disableHistory: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    embedder: {
        provider: string;
        config: {
            modelProperties?: Record<string, any> | undefined;
            apiKey?: string | undefined;
            model?: any;
            baseURL?: string | undefined;
            embeddingDims?: number | undefined;
            url?: string | undefined;
        };
    };
    vectorStore: {
        provider: string;
        config: {
            collectionName?: string | undefined;
            dimension?: number | undefined;
            client?: any;
        } & {
            [k: string]: unknown;
        };
    };
    llm: {
        provider: string;
        config: {
            modelProperties?: Record<string, any> | undefined;
            apiKey?: string | undefined;
            model?: any;
            baseURL?: string | undefined;
        };
    };
    version?: string | undefined;
    historyDbPath?: string | undefined;
    customPrompt?: string | undefined;
    enableGraph?: boolean | undefined;
    graphStore?: {
        provider: string;
        config: {
            url: string;
            username: string;
            password: string;
        };
        llm?: {
            provider: string;
            config: Record<string, any>;
        } | undefined;
        customPrompt?: string | undefined;
    } | undefined;
    historyStore?: {
        provider: string;
        config: Record<string, any>;
    } | undefined;
    disableHistory?: boolean | undefined;
}, {
    embedder: {
        provider: string;
        config: {
            modelProperties?: Record<string, any> | undefined;
            apiKey?: string | undefined;
            model?: any;
            baseURL?: string | undefined;
            embeddingDims?: number | undefined;
            url?: string | undefined;
        };
    };
    vectorStore: {
        provider: string;
        config: {
            collectionName?: string | undefined;
            dimension?: number | undefined;
            client?: any;
        } & {
            [k: string]: unknown;
        };
    };
    llm: {
        provider: string;
        config: {
            modelProperties?: Record<string, any> | undefined;
            apiKey?: string | undefined;
            model?: any;
            baseURL?: string | undefined;
        };
    };
    version?: string | undefined;
    historyDbPath?: string | undefined;
    customPrompt?: string | undefined;
    enableGraph?: boolean | undefined;
    graphStore?: {
        provider: string;
        config: {
            url: string;
            username: string;
            password: string;
        };
        llm?: {
            provider: string;
            config: Record<string, any>;
        } | undefined;
        customPrompt?: string | undefined;
    } | undefined;
    historyStore?: {
        provider: string;
        config: Record<string, any>;
    } | undefined;
    disableHistory?: boolean | undefined;
}>;

interface Entity {
    userId?: string;
    agentId?: string;
    runId?: string;
}
interface AddMemoryOptions extends Entity {
    metadata?: Record<string, any>;
    filters?: SearchFilters;
    infer?: boolean;
}
interface SearchMemoryOptions extends Entity {
    limit?: number;
    filters?: SearchFilters;
}
interface GetAllMemoryOptions extends Entity {
    limit?: number;
}
interface DeleteAllMemoryOptions extends Entity {
}

declare class Memory {
    private config;
    private customPrompt;
    private embedder;
    private vectorStore;
    private llm;
    private db;
    private collectionName;
    private apiVersion;
    private graphMemory?;
    private enableGraph;
    telemetryId: string;
    constructor(config?: Partial<MemoryConfig>);
    private _initializeTelemetry;
    private _getTelemetryId;
    private _captureEvent;
    static fromConfig(configDict: Record<string, any>): Memory;
    add(messages: string | Message[], config: AddMemoryOptions): Promise<SearchResult>;
    private addToVectorStore;
    get(memoryId: string): Promise<MemoryItem | null>;
    search(query: string, config: SearchMemoryOptions): Promise<SearchResult>;
    update(memoryId: string, data: string): Promise<{
        message: string;
    }>;
    delete(memoryId: string): Promise<{
        message: string;
    }>;
    deleteAll(config: DeleteAllMemoryOptions): Promise<{
        message: string;
    }>;
    history(memoryId: string): Promise<any[]>;
    reset(): Promise<void>;
    getAll(config: GetAllMemoryOptions): Promise<SearchResult>;
    private createMemory;
    private updateMemory;
    private deleteMemory;
}

interface GraphMemoryResult {
    deleted_entities: any[];
    added_entities: any[];
    relations?: any[];
}
declare class MemoryGraph {
    private config;
    private graph;
    private embeddingModel;
    private llm;
    private structuredLlm;
    private llmProvider;
    private threshold;
    constructor(config: MemoryConfig);
    add(data: string, filters: Record<string, any>): Promise<GraphMemoryResult>;
    search(query: string, filters: Record<string, any>, limit?: number): Promise<{
        source: string;
        relationship: string;
        destination: string;
    }[]>;
    deleteAll(filters: Record<string, any>): Promise<void>;
    getAll(filters: Record<string, any>, limit?: number): Promise<{
        source: any;
        relationship: any;
        target: any;
    }[]>;
    private _retrieveNodesFromData;
    private _establishNodesRelationsFromData;
    private _searchGraphDb;
    private _getDeleteEntitiesFromSearchOutput;
    private _deleteEntities;
    private _addEntities;
    private _removeSpacesFromEntities;
    private _searchSourceNode;
    private _searchDestinationNode;
}

interface Embedder {
    embed(text: string): Promise<number[]>;
    embedBatch(texts: string[]): Promise<number[][]>;
}

declare class OpenAIEmbedder implements Embedder {
    private openai;
    private model;
    private embeddingDims?;
    constructor(config: EmbeddingConfig);
    embed(text: string): Promise<number[]>;
    embedBatch(texts: string[]): Promise<number[][]>;
}

declare class OllamaEmbedder implements Embedder {
    private ollama;
    private model;
    private embeddingDims?;
    private initialized;
    constructor(config: EmbeddingConfig);
    embed(text: string): Promise<number[]>;
    embedBatch(texts: string[]): Promise<number[][]>;
    private ensureModelExists;
}

declare class GoogleEmbedder implements Embedder {
    private google;
    private model;
    private embeddingDims?;
    constructor(config: EmbeddingConfig);
    embed(text: string): Promise<number[]>;
    embedBatch(texts: string[]): Promise<number[][]>;
}

declare class AzureOpenAIEmbedder implements Embedder {
    private client;
    private model;
    private embeddingDims?;
    constructor(config: EmbeddingConfig);
    embed(text: string): Promise<number[]>;
    embedBatch(texts: string[]): Promise<number[][]>;
}

declare class LangchainEmbedder implements Embedder {
    private embedderInstance;
    private batchSize?;
    constructor(config: EmbeddingConfig);
    embed(text: string): Promise<number[]>;
    embedBatch(texts: string[]): Promise<number[][]>;
}

interface LLMResponse {
    content: string;
    role: string;
    toolCalls?: Array<{
        name: string;
        arguments: string;
    }>;
}
interface LLM {
    generateResponse(messages: Array<{
        role: string;
        content: string;
    }>, response_format?: {
        type: string;
    }, tools?: any[]): Promise<any>;
    generateChat(messages: Message[]): Promise<LLMResponse>;
}

declare class OpenAILLM implements LLM {
    private openai;
    private model;
    constructor(config: LLMConfig);
    generateResponse(messages: Message[], responseFormat?: {
        type: string;
    }, tools?: any[]): Promise<string | LLMResponse>;
    generateChat(messages: Message[]): Promise<LLMResponse>;
}

declare class GoogleLLM implements LLM {
    private google;
    private model;
    constructor(config: LLMConfig);
    generateResponse(messages: Message[], responseFormat?: {
        type: string;
    }, tools?: any[]): Promise<string | LLMResponse>;
    generateChat(messages: Message[]): Promise<LLMResponse>;
}

declare class OpenAIStructuredLLM implements LLM {
    private openai;
    private model;
    constructor(config: LLMConfig);
    generateResponse(messages: Message[], responseFormat?: {
        type: string;
    } | null, tools?: any[]): Promise<string | LLMResponse>;
    generateChat(messages: Message[]): Promise<LLMResponse>;
}

declare class AnthropicLLM implements LLM {
    private client;
    private model;
    constructor(config: LLMConfig);
    generateResponse(messages: Message[], responseFormat?: {
        type: string;
    }): Promise<string>;
    generateChat(messages: Message[]): Promise<LLMResponse>;
}

declare class GroqLLM implements LLM {
    private client;
    private model;
    constructor(config: LLMConfig);
    generateResponse(messages: Message[], responseFormat?: {
        type: string;
    }): Promise<string>;
    generateChat(messages: Message[]): Promise<LLMResponse>;
}

declare class OllamaLLM implements LLM {
    private ollama;
    private model;
    private initialized;
    constructor(config: LLMConfig);
    generateResponse(messages: Message[], responseFormat?: {
        type: string;
    }, tools?: any[]): Promise<string | LLMResponse>;
    generateChat(messages: Message[]): Promise<LLMResponse>;
    private ensureModelExists;
}

declare class MistralLLM implements LLM {
    private client;
    private model;
    constructor(config: LLMConfig);
    private contentToString;
    generateResponse(messages: Message[], responseFormat?: {
        type: string;
    }, tools?: any[]): Promise<string | LLMResponse>;
    generateChat(messages: Message[]): Promise<LLMResponse>;
}

declare class LangchainLLM implements LLM {
    private llmInstance;
    private modelName;
    constructor(config: LLMConfig);
    generateResponse(messages: Message[], response_format?: {
        type: string;
    }, tools?: any[]): Promise<string | LLMResponse>;
    generateChat(messages: Message[]): Promise<LLMResponse>;
}

interface VectorStore {
    insert(vectors: number[][], ids: string[], payloads: Record<string, any>[]): Promise<void>;
    search(query: number[], limit?: number, filters?: SearchFilters): Promise<VectorStoreResult[]>;
    get(vectorId: string): Promise<VectorStoreResult | null>;
    update(vectorId: string, vector: number[], payload: Record<string, any>): Promise<void>;
    delete(vectorId: string): Promise<void>;
    deleteCol(): Promise<void>;
    list(filters?: SearchFilters, limit?: number): Promise<[VectorStoreResult[], number]>;
    getUserId(): Promise<string>;
    setUserId(userId: string): Promise<void>;
    initialize(): Promise<void>;
}

declare class MemoryVectorStore implements VectorStore {
    private db;
    private dimension;
    private dbPath;
    constructor(config: VectorStoreConfig);
    private init;
    private run;
    private all;
    private getOne;
    private cosineSimilarity;
    private filterVector;
    insert(vectors: number[][], ids: string[], payloads: Record<string, any>[]): Promise<void>;
    search(query: number[], limit?: number, filters?: SearchFilters): Promise<VectorStoreResult[]>;
    get(vectorId: string): Promise<VectorStoreResult | null>;
    update(vectorId: string, vector: number[], payload: Record<string, any>): Promise<void>;
    delete(vectorId: string): Promise<void>;
    deleteCol(): Promise<void>;
    list(filters?: SearchFilters, limit?: number): Promise<[VectorStoreResult[], number]>;
    getUserId(): Promise<string>;
    setUserId(userId: string): Promise<void>;
    initialize(): Promise<void>;
}

interface QdrantConfig extends VectorStoreConfig {
    client?: QdrantClient;
    host?: string;
    port?: number;
    path?: string;
    url?: string;
    apiKey?: string;
    onDisk?: boolean;
    collectionName: string;
    embeddingModelDims: number;
    dimension?: number;
}
declare class Qdrant implements VectorStore {
    private client;
    private readonly collectionName;
    private dimension;
    constructor(config: QdrantConfig);
    private createFilter;
    insert(vectors: number[][], ids: string[], payloads: Record<string, any>[]): Promise<void>;
    search(query: number[], limit?: number, filters?: SearchFilters): Promise<VectorStoreResult[]>;
    get(vectorId: string): Promise<VectorStoreResult | null>;
    update(vectorId: string, vector: number[], payload: Record<string, any>): Promise<void>;
    delete(vectorId: string): Promise<void>;
    deleteCol(): Promise<void>;
    list(filters?: SearchFilters, limit?: number): Promise<[VectorStoreResult[], number]>;
    private generateUUID;
    getUserId(): Promise<string>;
    setUserId(userId: string): Promise<void>;
    initialize(): Promise<void>;
}

interface RedisConfig extends VectorStoreConfig {
    redisUrl: string;
    collectionName: string;
    embeddingModelDims: number;
    username?: string;
    password?: string;
}
declare class RedisDB implements VectorStore {
    private client;
    private readonly indexName;
    private readonly indexPrefix;
    private readonly schema;
    constructor(config: RedisConfig);
    private createIndex;
    initialize(): Promise<void>;
    insert(vectors: number[][], ids: string[], payloads: Record<string, any>[]): Promise<void>;
    search(query: number[], limit?: number, filters?: SearchFilters): Promise<VectorStoreResult[]>;
    get(vectorId: string): Promise<VectorStoreResult | null>;
    update(vectorId: string, vector: number[], payload: Record<string, any>): Promise<void>;
    delete(vectorId: string): Promise<void>;
    deleteCol(): Promise<void>;
    list(filters?: SearchFilters, limit?: number): Promise<[VectorStoreResult[], number]>;
    close(): Promise<void>;
    getUserId(): Promise<string>;
    setUserId(userId: string): Promise<void>;
}

interface SupabaseConfig extends VectorStoreConfig {
    supabaseUrl: string;
    supabaseKey: string;
    tableName: string;
    embeddingColumnName?: string;
    metadataColumnName?: string;
}
declare class SupabaseDB implements VectorStore {
    private client;
    private readonly tableName;
    private readonly embeddingColumnName;
    private readonly metadataColumnName;
    constructor(config: SupabaseConfig);
    initialize(): Promise<void>;
    insert(vectors: number[][], ids: string[], payloads: Record<string, any>[]): Promise<void>;
    search(query: number[], limit?: number, filters?: SearchFilters): Promise<VectorStoreResult[]>;
    get(vectorId: string): Promise<VectorStoreResult | null>;
    update(vectorId: string, vector: number[], payload: Record<string, any>): Promise<void>;
    delete(vectorId: string): Promise<void>;
    deleteCol(): Promise<void>;
    list(filters?: SearchFilters, limit?: number): Promise<[VectorStoreResult[], number]>;
    getUserId(): Promise<string>;
    setUserId(userId: string): Promise<void>;
}

interface LangchainStoreConfig extends VectorStoreConfig {
    client: VectorStore$1;
}
declare class LangchainVectorStore implements VectorStore {
    private lcStore;
    private dimension?;
    private storeUserId;
    constructor(config: LangchainStoreConfig);
    insert(vectors: number[][], ids: string[], payloads: Record<string, any>[]): Promise<void>;
    search(query: number[], limit?: number, filters?: SearchFilters): Promise<VectorStoreResult[]>;
    get(vectorId: string): Promise<VectorStoreResult | null>;
    update(vectorId: string, vector: number[], payload: Record<string, any>): Promise<void>;
    delete(vectorId: string): Promise<void>;
    list(filters?: SearchFilters, limit?: number): Promise<[VectorStoreResult[], number]>;
    deleteCol(): Promise<void>;
    getUserId(): Promise<string>;
    setUserId(userId: string): Promise<void>;
    initialize(): Promise<void>;
}

interface VectorizeConfig extends VectorStoreConfig {
    apiKey?: string;
    indexName: string;
    accountId: string;
}
declare class VectorizeDB implements VectorStore {
    private client;
    private dimensions;
    private indexName;
    private accountId;
    constructor(config: VectorizeConfig);
    insert(vectors: number[][], ids: string[], payloads: Record<string, any>[]): Promise<void>;
    search(query: number[], limit?: number, filters?: SearchFilters): Promise<VectorStoreResult[]>;
    get(vectorId: string): Promise<VectorStoreResult | null>;
    update(vectorId: string, vector: number[], payload: Record<string, any>): Promise<void>;
    delete(vectorId: string): Promise<void>;
    deleteCol(): Promise<void>;
    list(filters?: SearchFilters, limit?: number): Promise<[VectorStoreResult[], number]>;
    private generateUUID;
    getUserId(): Promise<string>;
    setUserId(userId: string): Promise<void>;
    initialize(): Promise<void>;
}

/**
 * Configuration interface for Azure AI Search vector store
 */
interface AzureAISearchConfig extends VectorStoreConfig {
    /**
     * Azure AI Search service name (e.g., "my-search-service")
     */
    serviceName: string;
    /**
     * Index/collection name to use
     */
    collectionName: string;
    /**
     * API key for authentication (if not provided, uses DefaultAzureCredential)
     */
    apiKey?: string;
    /**
     * Vector embedding dimensions
     */
    embeddingModelDims: number;
    /**
     * Compression type: 'none', 'scalar', or 'binary'
     * @default 'none'
     */
    compressionType?: "none" | "scalar" | "binary";
    /**
     * Use half precision (float16) instead of full precision (float32)
     * @default false
     */
    useFloat16?: boolean;
    /**
     * Enable hybrid search (combines vector + text search)
     * @default false
     */
    hybridSearch?: boolean;
    /**
     * Vector filter mode: 'preFilter' or 'postFilter'
     * @default 'preFilter'
     */
    vectorFilterMode?: string;
}
/**
 * Azure AI Search vector store implementation
 * Supports vector search with hybrid search, compression, and filtering
 */
declare class AzureAISearch implements VectorStore {
    private searchClient;
    private indexClient;
    private readonly serviceName;
    private readonly indexName;
    private readonly embeddingModelDims;
    private readonly compressionType;
    private readonly useFloat16;
    private readonly hybridSearch;
    private readonly vectorFilterMode;
    private readonly apiKey;
    constructor(config: AzureAISearchConfig);
    /**
     * Initialize the Azure AI Search index if it doesn't exist
     */
    initialize(): Promise<void>;
    /**
     * Create a new index in Azure AI Search
     */
    private createCol;
    /**
     * Generate a document for insertion
     */
    private generateDocument;
    /**
     * Insert vectors into the index
     */
    insert(vectors: number[][], ids: string[], payloads: Record<string, any>[]): Promise<void>;
    /**
     * Sanitize filter keys to remove non-alphanumeric characters
     */
    private sanitizeKey;
    /**
     * Build OData filter expression from SearchFilters
     */
    private buildFilterExpression;
    /**
     * Extract JSON from payload string
     * Handles cases where payload might have extra text
     */
    private extractJson;
    /**
     * Search for similar vectors
     */
    search(query: number[], limit?: number, filters?: SearchFilters): Promise<VectorStoreResult[]>;
    /**
     * Delete a vector by ID
     */
    delete(vectorId: string): Promise<void>;
    /**
     * Update a vector and its payload
     */
    update(vectorId: string, vector: number[], payload: Record<string, any>): Promise<void>;
    /**
     * Retrieve a vector by ID
     */
    get(vectorId: string): Promise<VectorStoreResult | null>;
    /**
     * List all collections (indexes)
     */
    private listCols;
    /**
     * Delete the index
     */
    deleteCol(): Promise<void>;
    /**
     * Get information about the index
     */
    private colInfo;
    /**
     * List all vectors in the index
     */
    list(filters?: SearchFilters, limit?: number): Promise<[VectorStoreResult[], number]>;
    /**
     * Generate a random user ID
     */
    private generateUUID;
    /**
     * Get user ID from memory_migrations collection
     * Required by VectorStore interface
     */
    getUserId(): Promise<string>;
    /**
     * Set user ID in memory_migrations collection
     * Required by VectorStore interface
     */
    setUserId(userId: string): Promise<void>;
    /**
     * Reset the index by deleting and recreating it
     */
    reset(): Promise<void>;
}

interface HistoryManager {
    addHistory(memoryId: string, previousValue: string | null, newValue: string | null, action: string, createdAt?: string, updatedAt?: string, isDeleted?: number): Promise<void>;
    getHistory(memoryId: string): Promise<any[]>;
    reset(): Promise<void>;
    close(): void;
}

declare class SQLiteManager implements HistoryManager {
    private db;
    constructor(dbPath: string);
    private init;
    private run;
    private all;
    addHistory(memoryId: string, previousValue: string | null, newValue: string | null, action: string, createdAt?: string, updatedAt?: string, isDeleted?: number): Promise<void>;
    getHistory(memoryId: string): Promise<any[]>;
    reset(): Promise<void>;
    close(): void;
}

declare class DummyHistoryManager {
    constructor();
    addHistory(memoryId: string, previousValue: string | null, newValue: string | null, action: string, createdAt?: string, updatedAt?: string, isDeleted?: number): Promise<void>;
    getHistory(memoryId: string): Promise<any[]>;
    reset(): Promise<void>;
    close(): void;
}

interface SupabaseHistoryConfig {
    supabaseUrl: string;
    supabaseKey: string;
    tableName?: string;
}
declare class SupabaseHistoryManager implements HistoryManager {
    private supabase;
    private readonly tableName;
    constructor(config: SupabaseHistoryConfig);
    private initializeSupabase;
    addHistory(memoryId: string, previousValue: string | null, newValue: string | null, action: string, createdAt?: string, updatedAt?: string, isDeleted?: number): Promise<void>;
    getHistory(memoryId: string): Promise<any[]>;
    reset(): Promise<void>;
    close(): void;
}

declare class MemoryHistoryManager implements HistoryManager {
    private memoryStore;
    addHistory(memoryId: string, previousValue: string | null, newValue: string | null, action: string, createdAt?: string, updatedAt?: string, isDeleted?: number): Promise<void>;
    getHistory(memoryId: string): Promise<any[]>;
    reset(): Promise<void>;
    close(): void;
}

declare class EmbedderFactory {
    static create(provider: string, config: EmbeddingConfig): Embedder;
}
declare class LLMFactory {
    static create(provider: string, config: LLMConfig): LLM;
}
declare class VectorStoreFactory {
    static create(provider: string, config: VectorStoreConfig): VectorStore;
}
declare class HistoryManagerFactory {
    static create(provider: string, config: HistoryStoreConfig): HistoryManager;
}

declare class BM25 {
    private documents;
    private k1;
    private b;
    private avgDocLength;
    private docFreq;
    private docLengths;
    private idf;
    constructor(documents: string[][], k1?: number, b?: number);
    private computeIdf;
    private score;
    search(query: string[]): string[][];
}

interface Logger {
    info: (message: string) => void;
    error: (message: string) => void;
    debug: (message: string) => void;
    warn: (message: string) => void;
}
declare const logger: Logger;

declare const UPDATE_GRAPH_PROMPT = "\nYou are an AI expert specializing in graph memory management and optimization. Your task is to analyze existing graph memories alongside new information, and update the relationships in the memory list to ensure the most accurate, current, and coherent representation of knowledge.\n\nInput:\n1. Existing Graph Memories: A list of current graph memories, each containing source, target, and relationship information.\n2. New Graph Memory: Fresh information to be integrated into the existing graph structure.\n\nGuidelines:\n1. Identification: Use the source and target as primary identifiers when matching existing memories with new information.\n2. Conflict Resolution:\n   - If new information contradicts an existing memory:\n     a) For matching source and target but differing content, update the relationship of the existing memory.\n     b) If the new memory provides more recent or accurate information, update the existing memory accordingly.\n3. Comprehensive Review: Thoroughly examine each existing graph memory against the new information, updating relationships as necessary. Multiple updates may be required.\n4. Consistency: Maintain a uniform and clear style across all memories. Each entry should be concise yet comprehensive.\n5. Semantic Coherence: Ensure that updates maintain or improve the overall semantic structure of the graph.\n6. Temporal Awareness: If timestamps are available, consider the recency of information when making updates.\n7. Relationship Refinement: Look for opportunities to refine relationship descriptions for greater precision or clarity.\n8. Redundancy Elimination: Identify and merge any redundant or highly similar relationships that may result from the update.\n\nMemory Format:\nsource -- RELATIONSHIP -- destination\n\nTask Details:\n======= Existing Graph Memories:=======\n{existing_memories}\n\n======= New Graph Memory:=======\n{new_memories}\n\nOutput:\nProvide a list of update instructions, each specifying the source, target, and the new relationship to be set. Only include memories that require updates.\n";
declare const EXTRACT_RELATIONS_PROMPT = "\nYou are an advanced algorithm designed to extract structured information from text to construct knowledge graphs. Your goal is to capture comprehensive and accurate information. Follow these key principles:\n\n1. Extract only explicitly stated information from the text.\n2. Establish relationships among the entities provided.\n3. Use \"USER_ID\" as the source entity for any self-references (e.g., \"I,\" \"me,\" \"my,\" etc.) in user messages.\nCUSTOM_PROMPT\n\nRelationships:\n    - Use consistent, general, and timeless relationship types.\n    - Example: Prefer \"professor\" over \"became_professor.\"\n    - Relationships should only be established among the entities explicitly mentioned in the user message.\n\nEntity Consistency:\n    - Ensure that relationships are coherent and logically align with the context of the message.\n    - Maintain consistent naming for entities across the extracted data.\n\nStrive to construct a coherent and easily understandable knowledge graph by eshtablishing all the relationships among the entities and adherence to the user's context.\n\nAdhere strictly to these guidelines to ensure high-quality knowledge graph extraction.\n";
declare const DELETE_RELATIONS_SYSTEM_PROMPT = "\nYou are a graph memory manager specializing in identifying, managing, and optimizing relationships within graph-based memories. Your primary task is to analyze a list of existing relationships and determine which ones should be deleted based on the new information provided.\nInput:\n1. Existing Graph Memories: A list of current graph memories, each containing source, relationship, and destination information.\n2. New Text: The new information to be integrated into the existing graph structure.\n3. Use \"USER_ID\" as node for any self-references (e.g., \"I,\" \"me,\" \"my,\" etc.) in user messages.\n\nGuidelines:\n1. Identification: Use the new information to evaluate existing relationships in the memory graph.\n2. Deletion Criteria: Delete a relationship only if it meets at least one of these conditions:\n   - Outdated or Inaccurate: The new information is more recent or accurate.\n   - Contradictory: The new information conflicts with or negates the existing information.\n3. DO NOT DELETE if their is a possibility of same type of relationship but different destination nodes.\n4. Comprehensive Analysis:\n   - Thoroughly examine each existing relationship against the new information and delete as necessary.\n   - Multiple deletions may be required based on the new information.\n5. Semantic Integrity:\n   - Ensure that deletions maintain or improve the overall semantic structure of the graph.\n   - Avoid deleting relationships that are NOT contradictory/outdated to the new information.\n6. Temporal Awareness: Prioritize recency when timestamps are available.\n7. Necessity Principle: Only DELETE relationships that must be deleted and are contradictory/outdated to the new information to maintain an accurate and coherent memory graph.\n\nNote: DO NOT DELETE if their is a possibility of same type of relationship but different destination nodes. \n\nFor example: \nExisting Memory: alice -- loves_to_eat -- pizza\nNew Information: Alice also loves to eat burger.\n\nDo not delete in the above example because there is a possibility that Alice loves to eat both pizza and burger.\n\nMemory Format:\nsource -- relationship -- destination\n\nProvide a list of deletion instructions, each specifying the relationship to be deleted.\n";
declare function getDeleteMessages(existingMemoriesString: string, data: string, userId: string): [string, string];
declare function formatEntities(entities: Array<{
    source: string;
    relationship: string;
    destination: string;
}>): string;

interface GraphToolParameters {
    source: string;
    destination: string;
    relationship: string;
    source_type?: string;
    destination_type?: string;
}
interface GraphEntitiesParameters {
    entities: Array<{
        entity: string;
        entity_type: string;
    }>;
}
interface GraphRelationsParameters {
    entities: Array<{
        source: string;
        relationship: string;
        destination: string;
    }>;
}
declare const GraphSimpleRelationshipArgsSchema: z.ZodObject<{
    source: z.ZodString;
    relationship: z.ZodString;
    destination: z.ZodString;
}, "strip", z.ZodTypeAny, {
    source: string;
    relationship: string;
    destination: string;
}, {
    source: string;
    relationship: string;
    destination: string;
}>;
declare const GraphAddRelationshipArgsSchema: z.ZodObject<z.objectUtil.extendShape<{
    source: z.ZodString;
    relationship: z.ZodString;
    destination: z.ZodString;
}, {
    source_type: z.ZodString;
    destination_type: z.ZodString;
}>, "strip", z.ZodTypeAny, {
    source: string;
    relationship: string;
    destination: string;
    source_type: string;
    destination_type: string;
}, {
    source: string;
    relationship: string;
    destination: string;
    source_type: string;
    destination_type: string;
}>;
declare const GraphExtractEntitiesArgsSchema: z.ZodObject<{
    entities: z.ZodArray<z.ZodObject<{
        entity: z.ZodString;
        entity_type: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        entity: string;
        entity_type: string;
    }, {
        entity: string;
        entity_type: string;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    entities: {
        entity: string;
        entity_type: string;
    }[];
}, {
    entities: {
        entity: string;
        entity_type: string;
    }[];
}>;
declare const GraphRelationsArgsSchema: z.ZodObject<{
    entities: z.ZodArray<z.ZodObject<{
        source: z.ZodString;
        relationship: z.ZodString;
        destination: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        source: string;
        relationship: string;
        destination: string;
    }, {
        source: string;
        relationship: string;
        destination: string;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    entities: {
        source: string;
        relationship: string;
        destination: string;
    }[];
}, {
    entities: {
        source: string;
        relationship: string;
        destination: string;
    }[];
}>;
declare const UPDATE_MEMORY_TOOL_GRAPH: {
    type: string;
    function: {
        name: string;
        description: string;
        parameters: {
            type: string;
            properties: {
                source: {
                    type: string;
                    description: string;
                };
                destination: {
                    type: string;
                    description: string;
                };
                relationship: {
                    type: string;
                    description: string;
                };
            };
            required: string[];
            additionalProperties: boolean;
        };
    };
};
declare const ADD_MEMORY_TOOL_GRAPH: {
    type: string;
    function: {
        name: string;
        description: string;
        parameters: {
            type: string;
            properties: {
                source: {
                    type: string;
                    description: string;
                };
                destination: {
                    type: string;
                    description: string;
                };
                relationship: {
                    type: string;
                    description: string;
                };
                source_type: {
                    type: string;
                    description: string;
                };
                destination_type: {
                    type: string;
                    description: string;
                };
            };
            required: string[];
            additionalProperties: boolean;
        };
    };
};
declare const NOOP_TOOL: {
    type: string;
    function: {
        name: string;
        description: string;
        parameters: {
            type: string;
            properties: {};
            required: never[];
            additionalProperties: boolean;
        };
    };
};
declare const RELATIONS_TOOL: {
    type: string;
    function: {
        name: string;
        description: string;
        parameters: {
            type: string;
            properties: {
                entities: {
                    type: string;
                    items: {
                        type: string;
                        properties: {
                            source: {
                                type: string;
                                description: string;
                            };
                            relationship: {
                                type: string;
                                description: string;
                            };
                            destination: {
                                type: string;
                                description: string;
                            };
                        };
                        required: string[];
                        additionalProperties: boolean;
                    };
                };
            };
            required: string[];
            additionalProperties: boolean;
        };
    };
};
declare const EXTRACT_ENTITIES_TOOL: {
    type: string;
    function: {
        name: string;
        description: string;
        parameters: {
            type: string;
            properties: {
                entities: {
                    type: string;
                    items: {
                        type: string;
                        properties: {
                            entity: {
                                type: string;
                                description: string;
                            };
                            entity_type: {
                                type: string;
                                description: string;
                            };
                        };
                        required: string[];
                        additionalProperties: boolean;
                    };
                    description: string;
                };
            };
            required: string[];
            additionalProperties: boolean;
        };
    };
};
declare const DELETE_MEMORY_TOOL_GRAPH: {
    type: string;
    function: {
        name: string;
        description: string;
        parameters: {
            type: string;
            properties: {
                source: {
                    type: string;
                    description: string;
                };
                relationship: {
                    type: string;
                    description: string;
                };
                destination: {
                    type: string;
                    description: string;
                };
            };
            required: string[];
            additionalProperties: boolean;
        };
    };
};

export { ADD_MEMORY_TOOL_GRAPH, type AddMemoryOptions, AnthropicLLM, AzureAISearch, AzureOpenAIEmbedder, BM25, DELETE_MEMORY_TOOL_GRAPH, DELETE_RELATIONS_SYSTEM_PROMPT, type DeleteAllMemoryOptions, DummyHistoryManager, EXTRACT_ENTITIES_TOOL, EXTRACT_RELATIONS_PROMPT, type Embedder, EmbedderFactory, type EmbeddingConfig, type Entity, type GetAllMemoryOptions, GoogleEmbedder, GoogleLLM, GraphAddRelationshipArgsSchema, type GraphEntitiesParameters, GraphExtractEntitiesArgsSchema, GraphRelationsArgsSchema, type GraphRelationsParameters, GraphSimpleRelationshipArgsSchema, type GraphStoreConfig, type GraphToolParameters, GroqLLM, type HistoryManager, HistoryManagerFactory, type HistoryStoreConfig, type LLM, type LLMConfig, LLMFactory, type LLMResponse, LangchainEmbedder, LangchainLLM, LangchainVectorStore, type Logger, Memory, type MemoryConfig, MemoryConfigSchema, MemoryGraph, MemoryHistoryManager, type MemoryItem, MemoryVectorStore, type Message, MistralLLM, type MultiModalMessages, NOOP_TOOL, type Neo4jConfig, OllamaEmbedder, OllamaLLM, OpenAIEmbedder, OpenAILLM, OpenAIStructuredLLM, Qdrant, RELATIONS_TOOL, RedisDB, SQLiteManager, type SearchFilters, type SearchMemoryOptions, type SearchResult, SupabaseDB, SupabaseHistoryManager, UPDATE_GRAPH_PROMPT, UPDATE_MEMORY_TOOL_GRAPH, type VectorStore, type VectorStoreConfig, VectorStoreFactory, type VectorStoreResult, VectorizeDB, formatEntities, getDeleteMessages, logger };
