<p align="center">
  <img src="public/Logo.png" width="300" alt="Mandamus Logo">
</p>

# ⚖️ MANDAMUS: The Judicial Intelligence Platform

Welcome to **Mandamus**, an advanced, AI-driven judicial platform designed to streamline court proceedings, reduce case pendency, and empower judges and lawyers with state-of-the-art technological tools. Built to handle the massive complexity of legal workflows, Mandamus integrates machine learning, secure real-time communication, and data-driven scheduling into a single unified platform.

---

## 🚀 The Five Core Systems

Mandamus is built upon five foundational pillars, each addressing a critical bottleneck in the traditional judicial system.

### 1. 🧠 Smart Case Summariser
**The Problem:** Judges and lawyers spend countless hours reading hundreds of pages of charge sheets, FIRs, and witness statements.
**The Solution:** 
* Ingests 500+ pages of case documents.
* Utilizes advanced **OCR + BART/Pegasus NLP models** to extract key facts.
* Condenses the entire docket into a clean, 1-page structured brief in under 60 seconds.
* Automatically highlights involved parties, key facts, and critical legal questions.

### 2. 🔍 Intelligent Precedent Finder
**The Problem:** Finding relevant past judgements across lakhs of cases is tedious and prone to missing crucial precedents.
**The Solution:**
* Powered by **Sentence Transformers** for semantic vector search.
* Scans through lakhs of Indian judgements to surface the top 5 most relevant past cases in under 15 seconds.
* Provides similarity scores and outcome summaries (e.g., Convicted, Acquitted).
* Allows contextual and semantic queries rather than rigid keyword searches.

### 3. 🖋️ Judgement Draft Generator
**The Problem:** Drafting judgements requires synthesizing facts, arguments, precedents, and statutes manually, leading to delays.
**The Solution:**
* Uses an advanced **RAG (Retrieval-Augmented Generation) pipeline**.
* Automatically combines the generated case summary, retrieved precedents, and relevant IPC/CrPC sections.
* Structures the draft into standard legal formats: Facts &rarr; Arguments &rarr; Legal Analysis &rarr; Order.
* Reduces drafting time by 80%, while ensuring every AI reasoning step remains visible and auditable for the judge's final review.

### 4. 📅 Smart Hearing Scheduler
**The Problem:** Unnecessary adjournments happen because cases are scheduled before documents are fully filed or parties are notified.
**The Solution:**
* Analyzes case readiness by syncing with **NJDG (National Judicial Data Grid)** data.
* Automatically checks for document completeness, party notifications, and pending advocate confirmations.
* Only schedules hearings when a case is 100% ready.
* Eliminates scheduling conflicts and minimizes courtroom downtime.

### 5. 🎥 Secure Virtual Hearing & Biometric Verification
**The Problem:** Virtual hearings are prone to unauthorized access, spoofing, and lack the gravitas of a physical courtroom.
**The Solution:**
* A bespoke virtual courtroom built with **WebRTC** for secure, low-latency video transmission.
* Mandates **facial recognition and voice biometric verification** before entry.
* Includes AI liveness detection to prevent spoofing and impersonation.
* All session logs and events are immutably stored in a **Delta Lake**.

---

## 🗺️ System Architecture

The following diagram illustrates how the frontend, intelligence layer, and real-time signaling components interact within the Mandamus ecosystem.

```mermaid
graph TD
    subgraph "Frontend Client (React + Vite)"
        UI[User Interface Dashboard]
        VH_Client[Virtual Hearing Interface]
        Draft_Editor[Judgement Editor]
    end

    subgraph "AI & Intelligence Services"
        Summariser[NLP Case Summariser]
        RAG[RAG Draft Generator]
        VectorDB[(Precedent Vector Database)]
        Bio[Biometric Verification Service]
    end

    subgraph "Backend Infrastructure (FastAPI)"
        API[API Gateway]
        Scheduler[Readiness Scheduler]
        NJDG[NJDG Data Sync]
    end

    subgraph "Real-Time & Storage"
        Signaling[WebRTC Signaling Server]
        Delta[(Delta Lake Logs)]
        PrimaryDB[(Primary Database)]
    end

    UI <--> API
    API --> Summariser
    API --> RAG
    RAG <--> VectorDB
    API --> Bio

    VH_Client <--> Signaling
    VH_Client <--> Bio
    
    API <--> Scheduler
    Scheduler <--> NJDG
    
    API <--> PrimaryDB
    Signaling --> Delta
```

---

## 🛠️ Data Flow & Execution Workflow

How a case progresses through the Mandamus platform:

```mermaid
sequenceDiagram
    participant Lawyer
    participant Platform as Mandamus Core
    participant AI as Intelligence Layer
    participant Judge
    
    Lawyer->>Platform: Uploads Case Files (FIRs, Petitions)
    Platform->>AI: Trigger OCR & NLP Summarisation
    AI-->>Judge: Delivers 1-Page Case Brief
    
    Judge->>AI: Request Precedents
    AI-->>Judge: Returns Top 5 Matching Cases
    
    Platform->>Platform: Check Case Readiness (NJDG Sync)
    Platform->>Judge: Case 100% Ready - Schedule Hearing
    
    Lawyer->>Platform: Join Virtual Hearing
    Platform->>AI: Run Biometric/Liveness Verification
    AI-->>Platform: Verification Passed
    Platform-->>Judge: Admit Verified Parties
    
    Judge->>AI: Generate Judgement Draft
    AI-->>Judge: Provides Structured Draft (Facts->Analysis->Order)
    Judge->>Platform: Finalize & Sign Order
```

---

## ⚙️ Technical Stack

**Frontend:**
* React.js (Vite)
* Tailwind CSS / Custom CSS Modules
* WebRTC for Virtual Hearings

**Backend & AI:**
* FastAPI (Python)
* Sentence Transformers (Semantic Search)
* BART/Pegasus (Text Summarization)
* RAG Architecture for Judgement Generation

**Database & Security:**
* Vector Databases for Precedent Search
* Delta Lake for Immutable Logging
* AES-256 Encrypted WebRTC Channels

---

## 💻 Developer Installation Guide

### Prerequisites
* Node.js (v18+)
* Python (3.9+)
* Git

### Frontend Setup
```bash
# Clone the repository
git clone https://github.com/chv-sneha/Mandamus.git
cd Mandamus

# Install dependencies
npm install

# Start the development server
npm run dev
```

### Backend Setup
```bash
# Navigate to the backend directory
cd backend

# Create and activate a virtual environment
python -m venv venv
source venv/bin/activate  # On Windows use: venv\Scripts\activate

# Install required packages
pip install -r requirements.txt

# Start the FastAPI server
uvicorn main:app --reload --port 8000
```

---

## 🛡️ Security & Compliance

* **Data Sovereignty:** All sensitive case data and personally identifiable information (PII) are stored with strict access controls.
* **Biometric Guardrails:** Virtual hearings cannot be accessed without successful facial and voice validation, ensuring absolute identity certainty.
* **Immutable Records:** Actions taken within the platform, including hearing logs and generated drafts, are securely audited to prevent tampering.

---

## 🤝 Contributing

We welcome contributions to make Mandamus even better. Please follow standard pull request procedures, ensuring that any new AI integrations or backend modifications are thoroughly documented and tested.

## 📄 License

This project is licensed under the MIT License.
