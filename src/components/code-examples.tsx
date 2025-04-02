"use client";

import { useState } from "react";
import { motion } from "framer-motion";

// Code examples for different AI implementation patterns
const codeExamples = [
  {
    id: "rag-implementation",
    title: "RAG Implementation Pattern",
    description: "Efficient Retrieval Augmented Generation implementation with optimized chunking, hybrid search, and response generation.",
    language: "python",
    code: `# RAG Implementation with Hybrid Search and Optimized Chunking
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain.vectorstores import PGVector
from langchain.retrievers import ContextualCompressionRetriever
from langchain.retrievers.document_compressors import DocumentCompressorPipeline
from langchain.llms import ChatOpenAI
from langchain.chains import create_qa_with_sources_chain

# 1. Optimized document chunking with content awareness
def process_documents(documents, chunk_size=1000, chunk_overlap=200):
    """Process documents with optimized chunking strategy"""
    text_splitter = RecursiveCharacterTextSplitter(
        chunk_size=chunk_size,
        chunk_overlap=chunk_overlap,
        separators=["\n\n", "\n", ". ", " ", ""]
    )
    
    chunks = text_splitter.split_documents(documents)
    
    # Add metadata to chunks for better retrieval context
    for i, chunk in enumerate(chunks):
        chunk.metadata["chunk_id"] = i
        # Extract and add section titles/headers from chunk content
        headers = extract_headers(chunk.page_content)
        if headers:
            chunk.metadata["section"] = headers
            
    return chunks

# 2. Hybrid vector retrieval with keyword boosting
class HybridRetriever:
    def __init__(self, vector_db, keywords_db):
        self.vector_db = vector_db
        self.keywords_db = keywords_db
    
    def get_relevant_documents(self, query, top_k=5):
        # Get vector similarity results
        vector_docs = self.vector_db.similarity_search(query, k=top_k)
        
        # Get keyword search results
        keyword_docs = self.keywords_db.search(query, k=top_k)
        
        # Combine and deduplicate results with custom ranking
        return self._hybrid_ranking(vector_docs, keyword_docs, query)
    
    def _hybrid_ranking(self, vector_docs, keyword_docs, query):
        # Implement custom ranking algorithm
        # Prioritize docs that appear in both result sets
        # ...implementation details...
        return ranked_results

# 3. Response generation with citation and fact checking
def generate_response(query, retrieved_docs, llm=None):
    if llm is None:
        llm = ChatOpenAI(model="gpt-4", temperature=0)
    
    # Create QA chain with source attribution
    qa_chain = create_qa_with_sources_chain(llm)
    
    # Generate response
    response = qa_chain(
        {"input_documents": retrieved_docs, "question": query},
        return_only_outputs=True
    )
    
    # Fact check the response against retrieved docs
    verified_response = fact_check_response(
        response["output_text"], 
        retrieved_docs
    )
    
    return verified_response

# Usage example
def rag_query(query, documents_db):
    # Initialize hybrid retriever
    retriever = HybridRetriever(vector_db=documents_db.vector_db, 
                                keywords_db=documents_db.keyword_db)
    
    # Apply retrieval context compression
    compression_retriever = ContextualCompressionRetriever(
        base_retriever=retriever,
        compressor=DocumentCompressorPipeline(...)
    )
    
    # Get relevant documents
    retrieved_docs = compression_retriever.get_relevant_documents(query)
    
    # Generate and verify response
    return generate_response(query, retrieved_docs)
`,
  },
  {
    id: "agent-orchestration",
    title: "Agent Orchestration Framework",
    description: "A modular framework for orchestrating multiple specialized agents with memory management and inter-agent communication.",
    language: "typescript",
    code: `// Agent Orchestration Framework with Specialized Agents and Memory Management
import { OpenAI } from "openai";
import { Redis } from "ioredis";
import { EventEmitter } from "events";

// Core agent interfaces
interface Tool {
  name: string;
  description: string;
  execute: (params: any) => Promise<any>;
}

interface AgentMemory {
  readMemory: (key: string) => Promise<any>;
  writeMemory: (key: string, value: any) => Promise<void>;
  searchMemory: (query: string) => Promise<any[]>;
}

// Specialized agent implementation
class SpecializedAgent {
  private model: OpenAI;
  private memory: AgentMemory;
  private tools: Tool[] = [];
  
  constructor(
    private name: string,
    private systemPrompt: string,
    modelName: string = "gpt-4"
  ) {
    this.model = new OpenAI({
      modelName: modelName
    });
    
    // Initialize agent memory
    this.memory = new RedisAgentMemory(name);
  }
  
  registerTool(tool: Tool): void {
    this.tools.push(tool);
  }
  
  async executeTask(task: string, context: any = {}): Promise<any> {
    try {
      // Check memory for similar past tasks
      const memories = await this.memory.searchMemory(task);
      
      // Construct prompt with context, tools, and memory
      const messages = [
        { role: "system", content: this.constructSystemPrompt(memories) },
        { role: "user", content: this.formatTask(task, context) }
      ];
      
      // Execute agent reasoning
      const response = await this.model.createChatCompletion({
        messages,
        functions: this.tools.map(t => ({
          name: t.name,
          description: t.description,
          // Function parameters...
        }))
      });
      
      // Handle tool calls if needed
      const toolCalls = response.choices[0]?.message?.tool_calls || [];
      if (toolCalls.length > 0) {
        return await this.handleToolCalls(toolCalls, task, context);
      }
      
      // Store task result in memory
      await this.memory.writeMemory(
        \`task:\${task.substring(0, 50)}\`, 
        response.choices[0]?.message?.content
      );
      
      return response.choices[0]?.message?.content;
    } catch (error) {
      console.error(\`Agent \${this.name} failed with error:\`, error);
      throw new Error(\`Agent execution failed: \${error.message}\`);
    }
  }
  
  private constructSystemPrompt(memories: any[]): string {
    // Combine base system prompt with relevant memories
    // ...implementation...
  }
  
  private formatTask(task: string, context: any): string {
    // Format task with context
    // ...implementation...
  }
  
  private async handleToolCalls(toolCalls: any[], task: string, context: any): Promise<any> {
    // Handle tool execution
    // ...implementation...
  }
}

// Agent Orchestrator to coordinate multiple agents
class AgentOrchestrator {
  private agents: Map<string, SpecializedAgent> = new Map();
  private eventBus: EventEmitter = new EventEmitter();
  private workflowDefinitions: Map<string, any> = new Map();
  
  constructor() {
    // Setup inter-agent communication
    this.eventBus.on("agent:message", this.handleAgentMessage.bind(this));
  }
  
  registerAgent(name: string, agent: SpecializedAgent): void {
    this.agents.set(name, agent);
  }
  
  defineWorkflow(name: string, steps: any[]): void {
    this.workflowDefinitions.set(name, steps);
  }
  
  async executeWorkflow(name: string, input: any): Promise<any> {
    const workflow = this.workflowDefinitions.get(name);
    if (!workflow) {
      throw new Error(\`Workflow \${name} not defined\`);
    }
    
    let context = { input, results: {} };
    for (const step of workflow) {
      // Determine the agent to use
      const agent = this.agents.get(step.agent);
      if (!agent) {
        throw new Error(\`Agent \${step.agent} not found\`);
      }
      
      // Execute the task with the agent
      context.results[step.name] = await agent.executeTask(
        step.task, 
        { ...context, currentStep: step.name }
      );
      
      // Handle conditional branching if specified
      if (step.condition && step.branches) {
        const branchKey = this.evaluateCondition(step.condition, context);
        const branch = step.branches[branchKey];
        if (branch) {
          // Recursive execution of branch
          // ...implementation...
        }
      }
    }
    
    return context.results;
  }
  
  private handleAgentMessage(message: any): void {
    // Route messages between agents
    // ...implementation...
  }
  
  private evaluateCondition(condition: string, context: any): string {
    // Evaluate workflow branching conditions
    // ...implementation...
  }
}

// Usage example
async function deployAgentSystem() {
  // Create specialized agents
  const researchAgent = new SpecializedAgent(
    "research",
    "You are a specialized research agent that finds and synthesizes information..."
  );
  
  const planningAgent = new SpecializedAgent(
    "planning",
    "You are a planning agent that creates structured execution plans..."
  );
  
  const executionAgent = new SpecializedAgent(
    "execution",
    "You are an execution agent that carries out specific tasks..."
  );
  
  // Register tools for each agent
  researchAgent.registerTool({
    name: "search",
    description: "Search for information online",
    execute: async (params) => { /* Implementation */ }
  });
  
  // Register agents with orchestrator
  const orchestrator = new AgentOrchestrator();
  orchestrator.registerAgent("research", researchAgent);
  orchestrator.registerAgent("planning", planningAgent);
  orchestrator.registerAgent("execution", executionAgent);
  
  // Define workflow
  orchestrator.defineWorkflow("research_and_execute", [
    { name: "gather_info", agent: "research", task: "Research {{topic}}" },
    { name: "create_plan", agent: "planning", task: "Create plan based on research" },
    { name: "execute_plan", agent: "execution", task: "Execute the plan" }
  ]);
  
  // Execute workflow
  return orchestrator.executeWorkflow("research_and_execute", { 
    topic: "AI implementation patterns" 
  });
}
`,
  },
  {
    id: "llm-caching",
    title: "LLM Cost Optimization",
    description: "Efficient LLM usage with intelligent caching, request batching, and fallback strategies for production environments.",
    language: "python",
    code: `# LLM Cost Optimization with Intelligent Caching and Request Batching
import time
import hashlib
import json
from typing import Dict, List, Optional, Tuple, Union
from redis import Redis
from openai import OpenAI
from anthropic import Anthropic

class LLMCostOptimizer:
    """Optimization layer for LLM interactions with caching, batching, and fallbacks."""
    
    def __init__(
        self, 
        primary_provider: str = "openai",
        cache_ttl: int = 3600,  # Default cache TTL of 1 hour
        batch_window_ms: int = 50,  # Batch requests within 50ms window
        enable_fallbacks: bool = True
    ):
        # Initialize LLM clients
        self.clients = {
            "openai": OpenAI(),
            "anthropic": Anthropic(),
            # Add more providers as needed
        }
        
        # Set primary and fallback providers
        self.primary_provider = primary_provider
        self.fallback_providers = [p for p in self.clients.keys() 
                                 if p != primary_provider]
        
        # Initialize cache
        self.cache = Redis(decode_responses=True)
        self.cache_ttl = cache_ttl
        
        # Batching configuration
        self.batch_window_ms = batch_window_ms
        self.batch_queue = {}
        self.last_batch_time = {}
        
        # Fallback configuration
        self.enable_fallbacks = enable_fallbacks
        self.provider_health = {p: 1.0 for p in self.clients.keys()}
        
    def get_completion(
        self, 
        prompt: str,
        model: str = "gpt-3.5-turbo",
        temperature: float = 0.7,
        max_tokens: int = 1000,
        cache_key: Optional[str] = None,
        force_refresh: bool = False
    ) -> Tuple[str, Dict]:
        """Get completion from LLM with optimization."""
        
        # Generate cache key if not provided
        if not cache_key:
            cache_key = self._generate_cache_key(prompt, model, temperature, max_tokens)
        
        # Check cache unless force refresh is specified
        if not force_refresh:
            cached_result = self._check_cache(cache_key)
            if cached_result:
                return cached_result, {"source": "cache", "provider": None}
        
        # Try to batch this request if similar requests are pending
        if self._should_batch(prompt, model):
            return self._add_to_batch(prompt, model, temperature, max_tokens, cache_key)
        
        # Process the request individually
        return self._process_request(prompt, model, temperature, max_tokens, cache_key)
    
    def _generate_cache_key(self, prompt: str, model: str, 
                           temperature: float, max_tokens: int) -> str:
        """Generate a deterministic cache key from request parameters."""
        key_components = {
            "prompt": prompt,
            "model": model,
            "temperature": temperature,
            "max_tokens": max_tokens
        }
        serialized = json.dumps(key_components, sort_keys=True)
        return f"llm:completion:{hashlib.md5(serialized.encode()).hexdigest()}"
    
    def _check_cache(self, cache_key: str) -> Optional[str]:
        """Check if result exists in cache."""
        return self.cache.get(cache_key)
    
    def _save_to_cache(self, cache_key: str, result: str) -> None:
        """Save result to cache with TTL."""
        self.cache.setex(cache_key, self.cache_ttl, result)
    
    def _should_batch(self, prompt: str, model: str) -> bool:
        """Determine if request should be batched."""
        current_time = time.time() * 1000  # Convert to ms
        
        if model not in self.last_batch_time:
            self.last_batch_time[model] = current_time
            return False
        
        # Check if we're within batching window
        time_diff = current_time - self.last_batch_time[model]
        return time_diff < self.batch_window_ms
    
    def _add_to_batch(
        self, 
        prompt: str, 
        model: str,
        temperature: float,
        max_tokens: int,
        cache_key: str
    ) -> Tuple[str, Dict]:
        """Add request to batch queue and process if batch window expired."""
        if model not in self.batch_queue:
            self.batch_queue[model] = []
            
        # Add to queue
        self.batch_queue[model].append({
            "prompt": prompt,
            "temperature": temperature,
            "max_tokens": max_tokens,
            "cache_key": cache_key
        })
        
        # Check if we should process batch now
        current_time = time.time() * 1000
        if current_time - self.last_batch_time[model] >= self.batch_window_ms:
            return self._process_batch(model)
        
        # Return placeholder, will be updated with actual result
        return "[BATCHED_REQUEST_PENDING]", {"source": "batch", "status": "pending"}
    
    def _process_batch(self, model: str) -> Tuple[str, Dict]:
        """Process all requests in the current batch."""
        if model not in self.batch_queue or not self.batch_queue[model]:
            return "", {"error": "Empty batch queue"}
            
        batch = self.batch_queue[model]
        self.batch_queue[model] = []
        self.last_batch_time[model] = time.time() * 1000
        
        # Implement batched request to provider API
        # This will depend on provider's batch API capabilities
        # ...implementation details...
        
        return results, {"source": "batch", "status": "complete"}
    
    def _process_request(
        self, 
        prompt: str,
        model: str,
        temperature: float,
        max_tokens: int, 
        cache_key: str
    ) -> Tuple[str, Dict]:
        """Process individual request with fallback capabilities."""
        # Try primary provider first
        try:
            result = self._call_provider(
                self.primary_provider, 
                prompt, 
                model, 
                temperature, 
                max_tokens
            )
            
            # Update provider health
            self.provider_health[self.primary_provider] = 1.0
            
            # Cache the successful result
            self._save_to_cache(cache_key, result)
            
            return result, {"source": "api", "provider": self.primary_provider}
            
        except Exception as e:
            # Reduce primary provider health score
            self.provider_health[self.primary_provider] *= 0.9
            
            # Try fallbacks if enabled
            if self.enable_fallbacks:
                for provider in self.fallback_providers:
                    try:
                        # Map model names between providers if needed
                        mapped_model = self._map_model_name(model, self.primary_provider, provider)
                        
                        result = self._call_provider(
                            provider, 
                            prompt, 
                            mapped_model, 
                            temperature, 
                            max_tokens
                        )
                        
                        # Update provider health
                        self.provider_health[provider] = 1.0
                        
                        # Cache the successful result
                        self._save_to_cache(cache_key, result)
                        
                        return result, {"source": "api", "provider": provider, "fallback": True}
                    except Exception as fallback_error:
                        # Reduce fallback provider health score
                        self.provider_health[provider] *= 0.9
                        continue
            
            # All providers failed
            raise Exception(f"All providers failed. Primary error: {str(e)}")
    
    def _call_provider(
        self, 
        provider: str,
        prompt: str,
        model: str,
        temperature: float,
        max_tokens: int
    ) -> str:
        """Call the specific LLM provider."""
        if provider == "openai":
            response = self.clients[provider].completions.create(
                model=model,
                prompt=prompt,
                temperature=temperature,
                max_tokens=max_tokens
            )
            return response.choices[0].text.strip()
            
        elif provider == "anthropic":
            # Map to Anthropic's API format
            response = self.clients[provider].completions.create(
                model=model,
                prompt=prompt,
                temperature=temperature,
                max_tokens=max_tokens
            )
            return response.completion.strip()
        
        else:
            raise ValueError(f"Unsupported provider: {provider}")
    
    def _map_model_name(self, model: str, from_provider: str, to_provider: str) -> str:
        """Map model names between providers."""
        # Mapping dictionary for model name translations
        model_mappings = {
            "openai": {
                "anthropic": {
                    "gpt-3.5-turbo": "claude-instant-1.2",
                    "gpt-4": "claude-2.1"
                }
            },
            "anthropic": {
                "openai": {
                    "claude-instant-1.2": "gpt-3.5-turbo",
                    "claude-2.1": "gpt-4"
                }
            }
        }
        
        try:
            return model_mappings[from_provider][to_provider][model]
        except KeyError:
            # If no mapping exists, try a reasonable default or return as-is
            return model

# Usage example
optimizer = LLMCostOptimizer(
    primary_provider="openai",
    cache_ttl=7200,  # 2 hours
    batch_window_ms=100,
    enable_fallbacks=True
)

result, metadata = optimizer.get_completion(
    prompt="Explain the importance of proper LLM cost optimization strategies.",
    model="gpt-4",
    temperature=0.3,
    max_tokens=1500
)
`,
  },
];

export default function CodeExamples() {
  const [activeTab, setActiveTab] = useState(codeExamples[0].id);
  
  const activeExample = codeExamples.find(ex => ex.id === activeTab) || codeExamples[0];

  return (
    <section className="py-24 bg-[#0A0A0A] border-t border-gray-800">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-start justify-between flex-wrap gap-8 mb-12"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center font-mono text-sm tracking-wide uppercase mb-4">
              <span className="text-accent">//</span>
              <span className="text-gray-400 ml-2">Implementation Patterns</span>
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-display font-light tracking-tight text-white mb-6">
              <span className="text-accent">Code</span> Examples
            </h2>
            
            <p className="text-lg text-gray-400 font-light leading-relaxed">
              Production-tested patterns that survived contact with reality. These aren't 
              theoretical optimizations—they're battle-hardened solutions that came from 
              fixing 3am production issues and optimizing systems that were burning through 
              budgets at alarming rates.
            </p>
          </div>
        </motion.div>

        {/* Code Example Tabs */}
        <div className="bg-gray-900/30 rounded-xl border border-gray-800 overflow-hidden">
          <div className="flex border-b border-gray-800">
            {codeExamples.map((example) => (
              <button
                key={example.id}
                onClick={() => setActiveTab(example.id)}
                className={`px-6 py-3 font-mono text-sm ${
                  activeTab === example.id
                    ? "bg-gray-800 text-accent border-b border-accent"
                    : "text-gray-400 hover:text-white hover:bg-gray-800/50"
                }`}
              >
                {example.title}
              </button>
            ))}
          </div>
          
          <div className="px-6 py-4 border-b border-gray-800 flex justify-between items-center">
            <div className="font-mono text-xs text-gray-500">
              {activeExample.id}.{activeExample.language === "python" ? "py" : "ts"}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400 font-mono">{activeExample.language}</span>
              <div className="flex space-x-1">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
            </div>
          </div>
          
          <div className="p-6">
            <div className="mb-4">
              <h3 className="text-xl text-white font-light mb-2">
                {activeExample.title}
              </h3>
              <p className="text-gray-400 text-sm">
                {activeExample.description}
              </p>
            </div>
            
            <div className="overflow-auto max-h-[500px] rounded-lg bg-gray-900 border border-gray-800 p-4">
              <pre className="font-mono text-sm text-gray-300 whitespace-pre">
                <code>{activeExample.code}</code>
              </pre>
            </div>
          </div>
          
          <div className="bg-gray-900/60 border-t border-gray-800 p-4 text-right">
            <a 
              href="/blog" 
              className="text-accent hover:text-white transition-colors duration-300 font-mono text-sm flex items-center gap-2 justify-end"
            >
              <span>Read full implementation guide</span>
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 7L18 12M18 12L13 17M18 12H6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}