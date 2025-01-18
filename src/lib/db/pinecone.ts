/* eslint-disable @typescript-eslint/no-non-null-assertion */
import { Pinecone } from "@pinecone-database/pinecone";
import { Document } from "@langchain/core/documents";
import { OpenAIEmbeddings } from "@langchain/openai";
import { PineconeStore } from "@langchain/pinecone";

// Define the schema for documents
interface DocumentSchema {
  metadata: Record<string, any>;
  pageContent: string;
}

// Singleton class for Pinecone operations
export class PineconeClient {
  private static instance: PineconeClient | null = null;
  private pinecone: Pinecone;
  private pineconeIndex: any;

  private constructor() {
    this.pinecone = new Pinecone();
    this.pineconeIndex = this.pinecone.Index(process.env.PINECONE_INDEX!);
  }

  // Method to get the singleton instance
  public static getInstance(): PineconeClient {
    if (PineconeClient.instance === null) {
      PineconeClient.instance = new PineconeClient();
    }
    return PineconeClient.instance;
  }

  // Add documents to Pinecone
  public async addDocuments(docs: DocumentSchema[]): Promise<void> {
    const documents = docs.map(doc => new Document(doc));
    await PineconeStore.fromDocuments(documents, new OpenAIEmbeddings(), {
      pineconeIndex: this.pineconeIndex,
      maxConcurrency: 5,
    });
  }

  // Method to create example documents (for demonstration)
  public async createExampleDocuments(): Promise<void> {
    const docs: DocumentSchema[] = [
      {
        metadata: { foo: "bar" },
        pageContent: "pinecone is a vector db",
      },
      {
        metadata: { foo: "bar" },
        pageContent: "the quick brown fox jumped over the lazy dog",
      },
      {
        metadata: { baz: "qux" },
        pageContent: "lorem ipsum dolor sit amet",
      },
      {
        metadata: { baz: "qux" },
        pageContent: "pinecones are the woody fruiting body and of a pine tree",
      },
    ];

    await this.addDocuments(docs);
  }
}
