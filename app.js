// Initialize Lucide icons
        lucide.createIcons();

        // Demo AI responses
        const demoResponses = [
            {
                text: `<p>Neural networks learn through a fascinating process called <strong>backpropagation</strong> combined with <em>gradient descent</em>. Here's how it works:</p>
<h3>The Learning Process</h3>
<ol>
<li><strong>Forward Pass</strong>: Input data flows through the network layers</li>
<li><strong>Loss Calculation</strong>: The network compares its prediction to the actual answer</li>
<li><strong>Backward Pass</strong>: Gradients are calculated to determine how each weight contributed to the error</li>
<li><strong>Weight Update</strong>: Weights are adjusted slightly to reduce the error</li>
</ol>
<p>This process repeats thousands or millions of times until the network makes accurate predictions.</p>
<div class="code-block-wrapper">
<div class="code-block-header">
<span class="code-language">python</span>
<button class="copy-code-btn"><i data-lucide="copy" style="width:12px;height:12px;"></i>Copy</button>
</div>
<div class="code-block">
<pre><code>def train_network(model, data, epochs):
    for epoch in range(epochs):
        predictions = model.forward(data.inputs)
        loss = calculate_loss(predictions, data.labels)
        gradients = backpropagate(loss)
        model.update_weights(gradients, learning_rate=0.01)
        print(f"Epoch {epoch}: Loss = {loss:.4f}")</code></pre>
</div>
</div>`
            },
            {
                text: `<p>I'd be happy to help you write a Python web scraper! Here's a robust implementation using <code>requests</code> and <code>BeautifulSoup</code>:</p>
<div class="code-block-wrapper">
<div class="code-block-header">
<span class="code-language">python</span>
<button class="copy-code-btn"><i data-lucide="copy" style="width:12px;height:12px;"></i>Copy</button>
</div>
<div class="code-block">
<pre><code>import requests
from bs4 import BeautifulSoup
import json

class WebScraper:
    def __init__(self, base_url):
        self.base_url = base_url
        self.session = requests.Session()
        self.session.headers.update({
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        })
    
    def fetch_page(self, endpoint):
        try:
            response = self.session.get(
                f"{self.base_url}/{endpoint}",
                timeout=10
            )
            response.raise_for_status()
            return response.text
        except requests.RequestException as e:
            print(f"Error fetching page: {e}")
            return None
    
    def parse_content(self, html):
        soup = BeautifulSoup(html, 'html.parser')
        data = []
        
        articles = soup.find_all('article')
        for article in articles:
            title = article.find('h2')
            link = article.find('a')
            
            if title and link:
                data.append({
                    'title': title.get_text(strip=True),
                    'url': link.get('href'),
                })
        
        return data
    
    def save_to_json(self, data, filename):
        with open(filename, 'w', encoding='utf-8') as f:
            json.dump(data, f, indent=2, ensure_ascii=False)
        print(f"Saved {len(data)} items to {filename}")

# Usage
scraper = WebScraper('https://example.com')
html = scraper.fetch_page('blog')
if html:
    articles = scraper.parse_content(html)
    scraper.save_to_json(articles, 'articles.json')</code></pre>
</div>
</div>
<p><strong>Key features:</strong></p>
<ul>
<li>Session management with proper headers</li>
<li>Error handling for network issues</li>
<li>Structured data extraction</li>
<li>JSON export functionality</li>
</ul>`
            },
            {
                text: `<p>Quantum entanglement is one of the most <em>bizarre</em> and fascinating phenomena in physics. Here's a simple explanation:</p>
<blockquote>"Entanglement is when two particles become connected in such a way that the state of one instantly influences the state of the other, no matter how far apart they are."</blockquote>
<h3>The Classic Analogy</h3>
<p>Imagine you have two coins that are magically linked. If you flip one and it lands on heads, you <strong>know with certainty</strong> that the other coin, even if it's on the other side of the universe, will land on tails. This correlation happens <em>instantaneously</em> — faster than light could travel between them.</p>
<h3>Why It Matters</h3>
<ol>
<li><strong>Quantum Computing</strong>: Entanglement enables quantum computers to process information in ways impossible for classical computers</li>
<li><strong>Cryptography</strong>: It provides theoretically unbreakable encryption</li>
<li><strong>Teleportation</strong>: Scientists can "teleport" quantum states using entanglement</li>
</ol>
<p>Einstein called it "spooky action at a distance" because it seemed to violate the speed of light. But experiments have repeatedly confirmed that entanglement is real and fundamental to our universe.</p>`
            },
            {
                text: `<p>Here's a comprehensive SaaS marketing strategy tailored for growth:</p>
<h3>Phase 1: Foundation (Months 1-3)</h3>
<ul>
<li><strong>Define your ICP</strong> (Ideal Customer Profile) with specific pain points</li>
<li><strong>Content marketing</strong>: Start a blog targeting long-tail keywords</li>
<li><strong>Product-led growth</strong>: Optimize your free trial/onboarding flow</li>
</ul>
<h3>Phase 2: Acquisition (Months 4-6)</h3>
<ol>
<li><strong>Paid Social</strong>: LinkedIn ads for B2B, Facebook for small business</li>
<li><strong>SEO Content Engine</strong>: Publish 2-3 high-quality articles weekly</li>
<li><strong>Partnership Program</strong>: Integrate with complementary tools</li>
<li><strong>Case Studies</strong>: Document early customer wins</li>
</ol>
<h3>Phase 3: Scale (Months 7-12)</h3>
<p>Focus on <em>retention over acquisition</em>. A 5% increase in retention can increase profits by 25-95%.</p>
<div class="code-block-wrapper">
<div class="code-block-header">
<span class="code-language">metrics</span>
<button class="copy-code-btn"><i data-lucide="copy" style="width:12px;height:12px;"></i>Copy</button>
</div>
<div class="code-block">
<pre><code>Key Metrics to Track:
- CAC (Customer Acquisition Cost) < $300
- LTV:CAC Ratio > 3:1
- Monthly Churn < 5%
- NPS Score > 50
- Trial-to-Paid Conversion > 20%</code></pre>
</div>
</div>
<p><strong>Pro tip:</strong> Build a community before you need it. Start a Slack or Discord for users — it becomes your most valuable marketing asset.</p>`
            }
        ];

        // Demo conversation data
        const demoConversations = {
            'How does a neural network learn?': [
                { type: 'user', text: 'How does a neural network learn?' },
                { type: 'ai', text: demoResponses[0].text }
            ],
            'Write a Python web scraper': [
                { type: 'user', text: 'Write a Python web scraper' },
                { type: 'ai', text: demoResponses[1].text }
            ],
            'Explain quantum entanglement': [
                { type: 'user', text: 'Explain quantum entanglement' },
                { type: 'ai', text: demoResponses[2].text }
            ],
            'Marketing strategy for SaaS': [
                { type: 'user', text: 'Marketing strategy for SaaS' },
                { type: 'ai', text: demoResponses[3].text }
            ],
            'Debug my React useEffect hook': [
                { type: 'user', text: 'Debug my React useEffect hook' },
                { type: 'ai', text: `<p>The most common <code>useEffect</code> issues are <strong>missing dependencies</strong> and <strong>infinite loops</strong>. Here are the fixes:</p>
<div class="code-block-wrapper">
<div class="code-block-header">
<span class="code-language">jsx</span>
<button class="copy-code-btn"><i data-lucide="copy" style="width:12px;height:12px;"></i>Copy</button>
</div>
<div class="code-block">
<pre><code>// ❌ Wrong: Missing dependency causes stale data
useEffect(() => {
  fetchUser(userId);
}, []); // Missing userId!

// ✅ Correct: Include all dependencies
useEffect(() => {
  fetchUser(userId);
}, [userId]);

// ❌ Wrong: Object in dependency causes infinite loop
useEffect(() => {
  doSomething(config);
}, [config]); // New object every render!

// ✅ Correct: Use primitive values or memoize
useEffect(() => {
  doSomething(config);
}, [config.id]); // Use primitive</code></pre>
</div>
</div>
<p><strong>Debug checklist:</strong></p>
<ol>
<li>Install ESLint plugin for React hooks</li>
<li>Wrap objects in <code>useMemo</code> if they go in deps</li>
<li>Wrap functions in <code>useCallback</code> if they go in deps</li>
<li>Use the <em>React DevTools Profiler</em> to visualize re-renders</li>
</ol>` }
            ]
        };

        // DOM Elements
        const sidebar = document.getElementById('sidebar');
        const sidebarToggle = document.querySelector('.sidebar-toggle');
        const newChatBtn = document.getElementById('newChatBtn');
        const chatMessages = document.getElementById('chatMessages');
        const welcomeState = document.getElementById('welcomeState');
        const messagesContainer = document.getElementById('messagesContainer');
        const messageInput = document.getElementById('messageInput');
        const sendBtn = document.getElementById('sendBtn');
        const charCounter = document.getElementById('charCounter');
        const chatTitle = document.getElementById('chatTitle');
        const historyItems = document.querySelectorAll('.history-item');
        const suggestionCards = document.querySelectorAll('.suggestion-card');
        const modelSelector = document.getElementById('modelSelector');

        // State
        let currentConversation = [];
        let isTyping = false;

        // Initialize
        function init() {
            setupEventListeners();
            lucide.createIcons();
        }

        function setupEventListeners() {
            // Sidebar toggle
            sidebarToggle.addEventListener('click', () => {
                sidebar.classList.toggle('open');
            });

            // New chat
            newChatBtn.addEventListener('click', startNewChat);

            // Send message
            sendBtn.addEventListener('click', sendMessage);
            messageInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                }
            });

            // Input auto-resize and validation
            messageInput.addEventListener('input', () => {
                autoResizeTextarea();
                updateCharCounter();
                updateSendButton();
            });

            // Suggestion cards
            suggestionCards.forEach(card => {
                card.addEventListener('click', () => {
                    const suggestion = card.dataset.suggestion;
                    messageInput.value = suggestion;
                    autoResizeTextarea();
                    updateCharCounter();
                    updateSendButton();
                    messageInput.focus();
                });
            });

            // History items
            historyItems.forEach(item => {
                item.addEventListener('click', (e) => {
                    if (e.target.closest('.history-delete')) return;
                    const title = item.dataset.title;
                    loadConversation(title);
                    if (window.innerWidth < 768) {
                        sidebar.classList.remove('open');
                    }
                });
            });

            // Delete history items
            document.querySelectorAll('.history-delete').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    btn.closest('.history-item').remove();
                });
            });

            // Chat title edit
            chatTitle.addEventListener('dblclick', () => {
                const newTitle = prompt('Enter new chat title:', chatTitle.textContent);
                if (newTitle && newTitle.trim()) {
                    chatTitle.textContent = newTitle.trim();
                }
            });

            // Click outside sidebar to close on mobile
            document.addEventListener('click', (e) => {
                if (window.innerWidth < 768 && 
                    sidebar.classList.contains('open') &&
                    !sidebar.contains(e.target) &&
                    !sidebarToggle.contains(e.target)) {
                    sidebar.classList.remove('open');
                }
            });
        }

        function autoResizeTextarea() {
            messageInput.style.height = 'auto';
            const newHeight = Math.min(messageInput.scrollHeight, 150);
            messageInput.style.height = newHeight + 'px';
        }

        function updateCharCounter() {
            const count = messageInput.value.length;
            charCounter.textContent = `${count}/2000`;
            charCounter.style.color = count > 1900 ? 'var(--danger)' : 'var(--text-tertiary)';
        }

        function updateSendButton() {
            sendBtn.disabled = messageInput.value.trim().length === 0;
        }

        function startNewChat() {
            currentConversation = [];
            messagesContainer.innerHTML = '';
            messagesContainer.classList.remove('active');
            welcomeState.style.display = 'flex';
            chatTitle.textContent = 'New Chat';
            messageInput.value = '';
            autoResizeTextarea();
            updateCharCounter();
            updateSendButton();
            if (window.innerWidth < 768) {
                sidebar.classList.remove('open');
            }
        }

        function loadConversation(title) {
            currentConversation = demoConversations[title] || [];
            chatTitle.textContent = title;
            
            if (currentConversation.length === 0) {
                messagesContainer.innerHTML = '';
                messagesContainer.classList.remove('active');
                welcomeState.style.display = 'flex';
                return;
            }

            welcomeState.style.display = 'none';
            messagesContainer.innerHTML = '';
            messagesContainer.classList.add('active');

            currentConversation.forEach((msg, index) => {
                if (msg.type === 'user') {
                    addUserMessage(msg.text, false);
                } else {
                    addAIMessage(msg.text, false);
                }
            });

            lucide.createIcons();
            scrollToBottom();
        }

        function sendMessage() {
            const text = messageInput.value.trim();
            if (!text || isTyping) return;

            // Hide welcome state
            welcomeState.style.display = 'none';
            messagesContainer.classList.add('active');

            // Add user message
            addUserMessage(text);
            currentConversation.push({ type: 'user', text });

            // Clear input
            messageInput.value = '';
            autoResizeTextarea();
            updateCharCounter();
            updateSendButton();

            // Update title if first message
            if (currentConversation.length === 1) {
                chatTitle.textContent = text.slice(0, 30) + (text.length > 30 ? '...' : '');
            }

            // Simulate AI response
            simulateAIResponse();
        }

        function addUserMessage(text, animate = true) {
            const wrapper = document.createElement('div');
            wrapper.className = 'user-message-wrapper';
            if (!animate) wrapper.style.animation = 'none';
            
            wrapper.innerHTML = `
                <div class="user-message">
                    <div class="user-bubble">${escapeHtml(text)}</div>
                    <div class="user-avatar-msg">U</div>
                </div>
            `;
            
            messagesContainer.appendChild(wrapper);
            scrollToBottom();
        }

        function addAIMessage(html, animate = true) {
            const wrapper = document.createElement('div');
            wrapper.className = 'ai-message-wrapper';
            if (!animate) wrapper.style.animation = 'none';
            
            wrapper.innerHTML = `
                <div class="ai-message">
                    <div class="ai-avatar">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M12 2C10 4 8 6 8 9c0 2 1 4 3 5v2l-2 2 3 1 2-1v-2c2-1 3-3 3-5 0-3-2-5-4-7z"/>
                            <path d="M8 18c-1 1-2 2-2 4"/>
                            <path d="M16 18c1 1 2 2 2 4"/>
                            <path d="M12 14v3"/>
                        </svg>
                    </div>
                    <div class="ai-content">
                        <div class="ai-text">${html}</div>
                        <div class="message-actions">
                            <button class="message-action-btn" aria-label="Copy" onclick="copyMessage(this)">
                                <i data-lucide="copy" style="width:14px;height:14px;"></i>
                            </button>
                            <button class="message-action-btn" aria-label="Regenerate">
                                <i data-lucide="refresh-cw" style="width:14px;height:14px;"></i>
                            </button>
                            <button class="message-action-btn" aria-label="Thumbs up">
                                <i data-lucide="thumbs-up" style="width:14px;height:14px;"></i>
                            </button>
                            <button class="message-action-btn" aria-label="Thumbs down">
                                <i data-lucide="thumbs-down" style="width:14px;height:14px;"></i>
                            </button>
                            <button class="message-action-btn" aria-label="Read aloud">
                                <i data-lucide="volume-2" style="width:14px;height:14px;"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `;
            
            messagesContainer.appendChild(wrapper);
            lucide.createIcons();
            
            // Setup copy buttons for code blocks
            wrapper.querySelectorAll('.copy-code-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const code = btn.closest('.code-block-wrapper').querySelector('code').textContent;
                    navigator.clipboard.writeText(code);
                    btn.innerHTML = '<i data-lucide="check" style="width:12px;height:12px;"></i>Copied!';
                    lucide.createIcons();
                    setTimeout(() => {
                        btn.innerHTML = '<i data-lucide="copy" style="width:12px;height:12px;"></i>Copy';
                        lucide.createIcons();
                    }, 2000);
                });
            });
            
            scrollToBottom();
        }

        function simulateAIResponse() {
            isTyping = true;
            
            // Show typing indicator
            const typingWrapper = document.createElement('div');
            typingWrapper.className = 'ai-message-wrapper typing-wrapper';
            typingWrapper.innerHTML = `
                <div class="ai-message">
                    <div class="ai-avatar">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M12 2C10 4 8 6 8 9c0 2 1 4 3 5v2l-2 2 3 1 2-1v-2c2-1 3-3 3-5 0-3-2-5-4-7z"/>
                            <path d="M8 18c-1 1-2 2-2 4"/>
                            <path d="M16 18c1 1 2 2 2 4"/>
                            <path d="M12 14v3"/>
                        </svg>
                    </div>
                    <div class="typing-indicator">
                        <div class="typing-dots">
                            <div class="typing-dot"></div>
                            <div class="typing-dot"></div>
                            <div class="typing-dot"></div>
                        </div>
                        <span class="typing-text">CrowMind is thinking...</span>
                    </div>
                </div>
            `;
            messagesContainer.appendChild(typingWrapper);
            scrollToBottom();

            // Random delay between 1.5-2.5 seconds
            const delay = 1500 + Math.random() * 1000;
            
            setTimeout(() => {
                typingWrapper.remove();
                
                // Select random response
                const response = demoResponses[Math.floor(Math.random() * demoResponses.length)];
                
                // Add AI message
                addAIMessage(response.text);
                currentConversation.push({ type: 'ai', text: response.text });
                
                isTyping = false;
            }, delay);
        }

        function scrollToBottom() {
            chatMessages.scrollTo({
                top: chatMessages.scrollHeight,
                behavior: 'smooth'
            });
        }

        function escapeHtml(text) {
            const div = document.createElement('div');
            div.textContent = text;
            return div.innerHTML;
        }

        // Global function for copy button
        window.copyMessage = function(btn) {
            const text = btn.closest('.ai-content').querySelector('.ai-text').textContent;
            navigator.clipboard.writeText(text);
            btn.innerHTML = '<i data-lucide="check" style="width:14px;height:14px;"></i>';
            lucide.createIcons();
            setTimeout(() => {
                btn.innerHTML = '<i data-lucide="copy" style="width:14px;height:14px;"></i>';
                lucide.createIcons();
            }, 2000);
        };

        // ─── Voice Feature ───

        // Voice-optimized demo responses (short, conversational, no markdown)
        const voiceResponses = [
            "Great question! Think of machine learning like teaching a child. Instead of giving them rules, you give them thousands of examples, and they figure out the patterns themselves. The more examples, the smarter they become.",
            "Absolutely. A neural network is just a series of mathematical functions stacked together. Each layer transforms the data a little, and by the end, the network has learned to recognize complex patterns that no human programmer explicitly wrote.",
            "Here is the key insight about quantum computing: regular computers think in ones and zeros. Quantum computers use qubits, which can be both one and zero at the same time. This lets them explore millions of possibilities simultaneously.",
            "The best way to learn programming is to build something you actually care about. Pick a small project — maybe a habit tracker or a weather app — and struggle through it. That struggle is where the real learning happens.",
            "Think of an API like a waiter at a restaurant. You do not go into the kitchen yourself. You tell the waiter what you want, they go get it, and they bring it back to you. That is exactly how APIs work between applications."
        ];

        // Voice session state
        let voiceSession = {
            isActive: false,
            isListening: false,
            isSpeaking: false,
            isProcessing: false,
            isMuted: false,
            speechRate: 1.0,
            transcript: [],
            startTime: null,
            exchangeCount: 0,
            currentInterim: null
        };

        let recognition = null;
        let synthesis = window.speechSynthesis;
        let availableVoices = [];
        let currentVoice = null;

        // Check browser support
        const isSpeechRecognitionSupported = 'SpeechRecognition' in window || 'webkitSpeechRecognition' in window;
        const isSpeechSynthesisSupported = 'speechSynthesis' in window;

        // DOM Elements for voice
        const voiceModal = document.getElementById('voiceModal');
        const voiceTeacherBtn = document.getElementById('voiceTeacherBtn');
        const voiceInputBtn = document.getElementById('voiceInputBtn');
        const voiceModalClose = document.getElementById('voiceModalClose');
        const voiceAvatar = document.getElementById('voiceAvatar');
        const soundWaves = document.getElementById('soundWaves');
        const waveformBars = document.getElementById('waveformBars');
        const voiceStatus = document.getElementById('voiceStatus');
        const voiceTranscript = document.getElementById('voiceTranscript');
        const micButton = document.getElementById('micButton');
        const micLabel = document.getElementById('micLabel');
        const muteBtn = document.getElementById('muteBtn');
        const speedBtns = document.querySelectorAll('.speed-btn');
        const voiceSelector = document.getElementById('voiceSelector');
        const endSessionBtn = document.getElementById('endSessionBtn');
        const voiceUnsupported = document.getElementById('voiceUnsupported');
        const sessionSummary = document.getElementById('sessionSummary');
        const sessionDuration = document.getElementById('sessionDuration');
        const sessionExchanges = document.getElementById('sessionExchanges');
        const viewTranscriptBtn = document.getElementById('viewTranscriptBtn');
        const newSessionBtn = document.getElementById('newSessionBtn');
        const closeSummaryBtn = document.getElementById('closeSummaryBtn');

        // Initialize voice feature
        function initVoice() {
            if (!isSpeechRecognitionSupported || !isSpeechSynthesisSupported) {
                voiceTeacherBtn.style.display = 'none';
                voiceInputBtn.style.display = 'none';
                return;
            }

            // Setup SpeechRecognition
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            recognition = new SpeechRecognition();
            recognition.continuous = false;
            recognition.interimResults = true;
            recognition.lang = 'en-US';
            recognition.maxAlternatives = 1;

            // Setup event listeners
            recognition.onstart = onRecognitionStart;
            recognition.onresult = onRecognitionResult;
            recognition.onerror = onRecognitionError;
            recognition.onend = onRecognitionEnd;

            // Load voices
            loadVoices();
            if (speechSynthesis.onvoiceschanged !== undefined) {
                speechSynthesis.onvoiceschanged = loadVoices;
            }

            // Voice UI event listeners
            voiceTeacherBtn.addEventListener('click', openVoiceModal);
            voiceInputBtn.addEventListener('click', openVoiceModal);
            voiceModalClose.addEventListener('click', closeVoiceModal);
            micButton.addEventListener('click', toggleListening);
            muteBtn.addEventListener('click', toggleMute);
            endSessionBtn.addEventListener('click', endSession);
            viewTranscriptBtn.addEventListener('click', viewTranscript);
            newSessionBtn.addEventListener('click', startNewSession);
            closeSummaryBtn.addEventListener('click', closeVoiceModal);

            // Speed selector
            speedBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    speedBtns.forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    voiceSession.speechRate = parseFloat(btn.dataset.speed);
                });
            });

            // Voice selector
            voiceSelector.addEventListener('change', (e) => {
                selectVoiceByName(e.target.value);
            });

            // Keyboard shortcuts
            document.addEventListener('keydown', (e) => {
                if (!voiceSession.isActive) return;
                
                if (e.key === 'Escape') {
                    if (voiceSession.isListening) {
                        stopListening();
                    } else if (sessionSummary.style.display !== 'none') {
                        closeVoiceModal();
                    } else {
                        closeVoiceModal();
                    }
                }
                
                if (e.key === ' ' && document.activeElement !== micButton) {
                    e.preventDefault();
                    toggleListening();
                }
            });
        }

        function loadVoices() {
            availableVoices = synthesis.getVoices().filter(v => v.lang.startsWith('en'));
            
            if (availableVoices.length > 0) {
                // Map voice names to available voices
                selectVoiceByName('sage');
            }
        }

        function selectVoiceByName(name) {
            if (availableVoices.length === 0) return;
            
            // Try to find a voice matching the persona
            const voiceMap = {
                'sage': availableVoices.find(v => v.name.toLowerCase().includes('male') || v.name.toLowerCase().includes('david') || v.name.toLowerCase().includes('daniel')),
                'echo': availableVoices.find(v => v.name.toLowerCase().includes('female') || v.name.toLowerCase().includes('zira') || v.name.toLowerCase().includes('samantha')),
                'nova': availableVoices.find(v => v.name.toLowerCase().includes('female') && (v.name.toLowerCase().includes('uk') || v.name.toLowerCase().includes('british'))),
                'atlas': availableVoices.find(v => v.name.toLowerCase().includes('male') && (v.name.toLowerCase().includes('uk') || v.name.toLowerCase().includes('british')))
            };
            
            currentVoice = voiceMap[name] || availableVoices[0];
        }

        function openVoiceModal() {
            voiceSession.isActive = true;
            voiceSession.transcript = [];
            voiceSession.exchangeCount = 0;
            voiceSession.startTime = Date.now();
            
            voiceModal.style.display = 'flex';
            voiceTeacherBtn.classList.add('active');
            voiceTranscript.innerHTML = '';
            sessionSummary.style.display = 'none';
            
            // Check browser support
            if (!isSpeechRecognitionSupported) {
                voiceUnsupported.style.display = 'block';
                return;
            }
            
            // Reset state
            setVoiceState('idle');
            
            // Focus trap
            micButton.focus();
            
            // Welcome message
            setTimeout(() => {
                speakText("Hello. I am Professor Crow, your virtual AI teacher. Ask me anything — I am here to help you understand.");
            }, 500);
            
            lucide.createIcons();
        }

        function closeVoiceModal() {
            if (voiceSession.isListening) {
                stopListening();
            }
            if (voiceSession.isSpeaking) {
                synthesis.cancel();
            }
            
            voiceSession.isActive = false;
            voiceModal.style.display = 'none';
            voiceTeacherBtn.classList.remove('active');
            
            // Return focus
            voiceTeacherBtn.focus();
        }

        function setVoiceState(state) {
            voiceAvatar.className = 'voice-avatar-container';
            soundWaves.classList.remove('active');
            waveformBars.classList.remove('active');
            voiceStatus.className = 'voice-status';
            micButton.classList.remove('listening');
            micButton.disabled = false;
            
            switch (state) {
                case 'idle':
                    voiceAvatar.classList.add('idle');
                    voiceStatus.textContent = 'Press the microphone to begin';
                    micLabel.textContent = 'Tap to Speak';
                    micButton.innerHTML = '<i data-lucide="mic" style="width:28px;height:28px;"></i>';
                    break;
                    
                case 'listening':
                    voiceAvatar.classList.add('listening');
                    soundWaves.classList.add('active');
                    voiceStatus.textContent = 'Listening...';
                    voiceStatus.classList.add('listening');
                    micButton.classList.add('listening');
                    micLabel.textContent = 'Tap to Stop';
                    micButton.innerHTML = '<i data-lucide="mic-off" style="width:28px;height:28px;"></i>';
                    break;
                    
                case 'processing':
                    voiceAvatar.classList.add('processing');
                    voiceStatus.textContent = 'Thinking';
                    voiceStatus.classList.add('processing');
                    micButton.disabled = true;
                    micLabel.textContent = 'Please wait';
                    break;
                    
                case 'speaking':
                    voiceAvatar.classList.add('speaking');
                    waveformBars.classList.add('active');
                    voiceStatus.textContent = 'Speaking...';
                    voiceStatus.classList.add('speaking');
                    micButton.disabled = true;
                    micLabel.textContent = 'Please wait';
                    break;
                    
                case 'error':
                    voiceStatus.textContent = 'Could not hear you. Please try again.';
                    voiceStatus.classList.add('error');
                    break;
            }
            
            lucide.createIcons();
        }

        function toggleListening() {
            if (voiceSession.isSpeaking || voiceSession.isProcessing) {
                // Interrupt speaking
                synthesis.cancel();
                voiceSession.isSpeaking = false;
            }
            
            if (voiceSession.isListening) {
                stopListening();
            } else {
                startListening();
            }
        }

        function startListening() {
            try {
                recognition.start();
            } catch (e) {
                console.error('Speech recognition error:', e);
            }
        }

        function stopListening() {
            try {
                recognition.stop();
            } catch (e) {
                console.error('Speech recognition stop error:', e);
            }
        }

        function onRecognitionStart() {
            voiceSession.isListening = true;
            voiceSession.currentInterim = null;
            setVoiceState('listening');
        }

        function onRecognitionResult(event) {
            let finalTranscript = '';
            let interimTranscript = '';
            
            for (let i = event.resultIndex; i < event.results.length; i++) {
                const transcript = event.results[i][0].transcript;
                if (event.results[i].isFinal) {
                    finalTranscript += transcript;
                } else {
                    interimTranscript += transcript;
                }
            }
            
            // Show interim transcript
            if (interimTranscript && !voiceSession.currentInterim) {
                voiceSession.currentInterim = addVoiceMessage('user', interimTranscript, true);
            } else if (interimTranscript && voiceSession.currentInterim) {
                updateVoiceMessage(voiceSession.currentInterim, interimTranscript);
            }
            
            // Handle final result
            if (finalTranscript) {
                if (voiceSession.currentInterim) {
                    updateVoiceMessage(voiceSession.currentInterim, finalTranscript, false);
                    voiceSession.currentInterim = null;
                } else {
                    addVoiceMessage('user', finalTranscript, false);
                }
                
                // Process the final transcript
                processUserSpeech(finalTranscript);
            }
        }

        function onRecognitionError(event) {
            console.error('Speech recognition error:', event.error);
            
            if (event.error === 'no-speech') {
                setVoiceState('error');
                setTimeout(() => setVoiceState('idle'), 3000);
            } else if (event.error === 'audio-capture') {
                voiceStatus.textContent = 'No microphone found. Please check your device.';
                voiceStatus.classList.add('error');
            } else if (event.error === 'not-allowed') {
                voiceStatus.textContent = 'Microphone access denied. Please allow permission.';
                voiceStatus.classList.add('error');
            }
            
            voiceSession.isListening = false;
        }

        function onRecognitionEnd() {
            voiceSession.isListening = false;
            
            if (!voiceSession.isProcessing && !voiceSession.isSpeaking) {
                setVoiceState('idle');
            }
        }

        function addVoiceMessage(type, text, isInterim = false) {
            const msgDiv = document.createElement('div');
            msgDiv.className = `voice-message ${type}${isInterim ? ' interim' : ''}`;
            
            if (type === 'user') {
                msgDiv.innerHTML = `
                    <div class="voice-message-bubble">${escapeHtml(text)}</div>
                    <div class="voice-message-avatar">U</div>
                `;
            } else {
                msgDiv.innerHTML = `
                    <div class="voice-message-avatar">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M12 2C10 4 8 6 8 9c0 2 1 4 3 5v2l-2 2 3 1 2-1v-2c2-1 3-3 3-5 0-3-2-5-4-7z"/>
                            <path d="M8 18c-1 1-2 2-2 4"/>
                            <path d="M16 18c1 1 2 2 2 4"/>
                            <path d="M12 14v3"/>
                        </svg>
                    </div>
                    <div class="voice-message-bubble">${escapeHtml(text)}</div>
                `;
            }
            
            voiceTranscript.appendChild(msgDiv);
            voiceTranscript.scrollTop = voiceTranscript.scrollHeight;
            
            return msgDiv;
        }

        function updateVoiceMessage(msgDiv, text, isFinal = null) {
            const bubble = msgDiv.querySelector('.voice-message-bubble');
            bubble.textContent = text;
            
            if (isFinal === false) {
                msgDiv.classList.remove('interim');
            }
        }

        function processUserSpeech(text) {
            voiceSession.isProcessing = true;
            setVoiceState('processing');
            
            // Also add to main chat
            welcomeState.style.display = 'none';
            messagesContainer.classList.add('active');
            addUserMessage(text);
            currentConversation.push({ type: 'user', text });
            
            // Random thinking delay
            const delay = 800 + Math.random() * 600;
            
            setTimeout(() => {
                // Select response
                const responseText = voiceResponses[voiceSession.exchangeCount % voiceResponses.length];
                voiceSession.exchangeCount++;
                
                // Add AI message to voice transcript
                addVoiceMessage('ai', responseText);
                
                // Add to main chat (as plain text)
                const aiWrapper = document.createElement('div');
                aiWrapper.className = 'ai-message-wrapper';
                aiWrapper.innerHTML = `
                    <div class="ai-message">
                        <div class="ai-avatar">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M12 2C10 4 8 6 8 9c0 2 1 4 3 5v2l-2 2 3 1 2-1v-2c2-1 3-3 3-5 0-3-2-5-4-7z"/>
                                <path d="M8 18c-1 1-2 2-2 4"/>
                                <path d="M16 18c1 1 2 2 2 4"/>
                                <path d="M12 14v3"/>
                            </svg>
                        </div>
                        <div class="ai-content">
                            <div class="ai-text"><p>${escapeHtml(responseText)}</p></div>
                        </div>
                    </div>
                `;
                messagesContainer.appendChild(aiWrapper);
                currentConversation.push({ type: 'ai', text: `<p>${escapeHtml(responseText)}</p>` });
                scrollToBottom();
                
                // Speak the response
                speakText(responseText);
            }, delay);
        }

        function speakText(text) {
            if (!isSpeechSynthesisSupported) return;
            
            // Strip markdown for speech
            const cleanText = text
                .replace(/\*\*/g, '')
                .replace(/\*/g, '')
                .replace(/#/g, '')
                .replace(/`/g, '')
                .replace(/>/g, '')
                .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
                .replace(/<[^>]+>/g, '');
            
            const utterance = new SpeechSynthesisUtterance(cleanText);
            utterance.rate = voiceSession.speechRate;
            utterance.pitch = 1.0;
            utterance.volume = voiceSession.isMuted ? 0 : 1.0;
            
            if (currentVoice) {
                utterance.voice = currentVoice;
            }
            
            utterance.onstart = () => {
                voiceSession.isSpeaking = true;
                voiceSession.isProcessing = false;
                setVoiceState('speaking');
            };
            
            utterance.onend = () => {
                voiceSession.isSpeaking = false;
                setVoiceState('idle');
            };
            
            utterance.onerror = (e) => {
                console.error('Speech synthesis error:', e);
                voiceSession.isSpeaking = false;
                setVoiceState('idle');
            };
            
            synthesis.speak(utterance);
        }

        function toggleMute() {
            voiceSession.isMuted = !voiceSession.isMuted;
            muteBtn.classList.toggle('muted', voiceSession.isMuted);
            
            const icon = muteBtn.querySelector('i');
            if (voiceSession.isMuted) {
                icon.setAttribute('data-lucide', 'volume-x');
            } else {
                icon.setAttribute('data-lucide', 'volume-2');
            }
            lucide.createIcons();
        }

        function endSession() {
            if (voiceSession.isListening) {
                stopListening();
            }
            if (voiceSession.isSpeaking) {
                synthesis.cancel();
            }
            
            // Calculate session stats
            const duration = Math.ceil((Date.now() - voiceSession.startTime) / 60000);
            sessionDuration.textContent = duration + ' min';
            sessionExchanges.textContent = voiceSession.exchangeCount;
            
            // Show summary
            sessionSummary.style.display = 'block';
            
            // Farewell message
            setTimeout(() => {
                const farewellUtterance = new SpeechSynthesisUtterance("It was a pleasure teaching you today. Come back anytime.");
                farewellUtterance.rate = voiceSession.speechRate;
                farewellUtterance.volume = voiceSession.isMuted ? 0 : 1.0;
                if (currentVoice) farewellUtterance.voice = currentVoice;
                synthesis.speak(farewellUtterance);
            }, 500);
        }

        function viewTranscript() {
            closeVoiceModal();
            scrollToBottom();
        }

        function startNewSession() {
            sessionSummary.style.display = 'none';
            voiceTranscript.innerHTML = '';
            voiceSession.transcript = [];
            voiceSession.exchangeCount = 0;
            voiceSession.startTime = Date.now();
            setVoiceState('idle');
            
            setTimeout(() => {
                speakText("Hello. I am Professor Crow, your virtual AI teacher. Ask me anything — I am here to help you understand.");
            }, 500);
        }

        // ─── Teacher Dashboard ───

        // Subject definitions with colors and icons
        const subjects = [
            { id: 'math', name: 'Mathematics', icon: 'square', color: '#7c6af7', lucideIcon: 'square' },
            { id: 'physics', name: 'Physics', icon: 'atom', color: '#5bc4e8', lucideIcon: 'atom' },
            { id: 'biology', name: 'Biology', icon: 'dna', color: '#5be87a', lucideIcon: 'dna' },
            { id: 'chemistry', name: 'Chemistry', icon: 'flask-conical', color: '#e8a85b', lucideIcon: 'flask-conical' },
            { id: 'history', name: 'History', icon: 'scroll', color: '#c9a84c', lucideIcon: 'scroll' },
            { id: 'geography', name: 'Geography', icon: 'globe', color: '#5be8c4', lucideIcon: 'globe' },
            { id: 'literature', name: 'Literature', icon: 'book-open', color: '#e85b8a', lucideIcon: 'book-open' },
            { id: 'cs', name: 'Computer Sci.', icon: 'cpu', color: '#a85be8', lucideIcon: 'cpu' }
        ];

        // Subject-aware AI response bank
        const subjectResponses = {
            math: [
                "Think of algebra as solving puzzles. Each equation is like a mystery where the variable x is the suspect, and your job is to figure out what number x is hiding.",
                "The key insight is that equations are balanced scales. Whatever you do to one side, you must do to the other to keep them equal.",
                "Formulas are like recipes. Plug in the ingredients (values), follow the steps (operations), and you get your result.",
                "Mathematics is the language of patterns. Once you see the pattern, the solution becomes obvious."
            ],
            physics: [
                "Newton's laws aren't just rules, they're the operating system of the universe. Everything that moves follows these principles.",
                "Energy cannot be created or destroyed, only transformed. This conservation law is why a ball rolling downhill gains speed.",
                "Think of force as a push or pull. When forces balance, objects stay still or move at constant speed.",
                "Gravity is not just a force, it's the curvature of space and time around mass."
            ],
            biology: [
                "Cells are the fundamental units of life, like tiny factories with specialized departments called organelles.",
                "DNA is the instruction manual for building and running an organism, written in a four-letter alphabet.",
                "Evolution is not about survival of the fittest, but survival of the fit enough to reproduce.",
                "Photosynthesis is nature's way of capturing sunlight and storing it as chemical energy."
            ],
            chemistry: [
                "The periodic table arranges elements by their properties, revealing patterns that predict how elements behave.",
                "Chemical bonds are like relationships between atoms. Some share electrons (covalent), some give them away (ionic).",
                "Molecules are like LEGO sets. Same atoms, different arrangements, completely different properties.",
                "Reactions rearrange atoms but never create or destroy them, following the law of conservation of mass."
            ],
            history: [
                "History isn't just dates and names, it's understanding the causes and effects that shaped our world.",
                "World War II fundamentally reshaped the global order, ending colonial empires and beginning the nuclear age.",
                "The Renaissance wasn't just about art, it was a rebirth of questioning authority and seeking knowledge.",
                "Industrial Revolution transformed human life more than any other event, moving us from farms to factories."
            ],
            geography: [
                "Climate zones are determined by latitude, elevation, and distance from oceans, creating diverse ecosystems.",
                "Tectonic plates move slowly but constantly, building mountains and causing earthquakes at their boundaries.",
                "Population density follows patterns based on resources, climate, and economic opportunities.",
                "Water shapes civilization. Rivers, lakes, and coastlines have always been centers of human settlement."
            ],
            literature: [
                "A story has structure: exposition introduces, rising action builds, climax peaks, falling action resolves.",
                "Characters drive narrative through their desires, conflicts, and transformations across the story arc.",
                "Theme is the underlying message, what the story reveals about human nature or the world.",
                "Point of view shapes everything. First person is intimate, third person is flexible, omniscient is godlike."
            ],
            cs: [
                "The internet is a network of networks, packets of data finding their way through routers like mail through post offices.",
                "Algorithms are recipes for computers, step-by-step instructions that solve problems efficiently.",
                "Binary is how computers think. Everything — text, images, sound — becomes ones and zeros eventually.",
                "A CPU is the brain, RAM is short-term memory, and storage is long-term memory. Together they run programs."
            ],
            general: [
                "Great question! Learning is about connecting new ideas to what you already know.",
                "Let me break this down into simple steps so it's easier to understand.",
                "This is a fascinating topic. The key is to look at it from multiple angles.",
                "Think of it this way: complex ideas are just simple ideas layered together."
            ]
        };

        // Lesson data for all subjects
        const lessonsData = {
            math: {
                topics: [
                    {
                        name: 'Algebra',
                        lessons: [
                            {
                                id: 'algebra-intro',
                                title: 'Introduction to Variables',
                                slides: [
                                    {
                                        type: 'title',
                                        title: 'Introduction to Variables',
                                        subject: 'math',
                                        duration: '~10 min',
                                        objectives: ['Understand what variables represent', 'Learn to use x, y, and z in equations', 'Translate word problems to algebra']
                                    },
                                    {
                                        type: 'concept',
                                        title: 'What is a Variable?',
                                        content: '<p>A variable is a symbol that represents an unknown value. Think of it as a container that can hold different numbers.</p><p>In algebra, we commonly use letters like x, y, and z as variables. Just like a box can hold different objects, a variable can represent different values.</p>',
                                        takeaway: 'Variables are placeholders that allow us to write general rules and equations that work for many different values.'
                                    },
                                    {
                                        type: 'example',
                                        title: 'Worked Example: Age Problem',
                                        problem: 'Sarah is 5 years older than her brother Tom. If Tom is x years old, how old is Sarah?',
                                        steps: [
                                            'Identify what we know: Tom\'s age = x',
                                            'Understand the relationship: Sarah is 5 years older',
                                            'Write the expression: Sarah\'s age = x + 5',
                                            'Verify: If Tom is 10, Sarah is 10 + 5 = 15 ✓'
                                        ],
                                        answer: 'Sarah\'s age = x + 5'
                                    },
                                    {
                                        type: 'quiz',
                                        title: 'Check Your Understanding',
                                        question: 'If apples cost $2 each and you buy n apples, what is the total cost?',
                                        options: ['2 + n', '2n', '2 ÷ n', 'n - 2'],
                                        correct: 1,
                                        explanation: 'When each item costs $2, the total cost is 2 multiplied by the number of items (n). So the answer is 2n.'
                                    },
                                    {
                                        type: 'summary',
                                        title: 'Lesson Complete!',
                                        points: [
                                            'Variables represent unknown values',
                                            'Common variables are x, y, z',
                                            'Variables help us write general equations',
                                            'Word problems can be translated to algebraic expressions'
                                        ]
                                    }
                                ]
                            },
                            {
                                id: 'linear-equations',
                                title: 'Linear Equations',
                                slides: [
                                    {
                                        type: 'title',
                                        title: 'Linear Equations',
                                        subject: 'math',
                                        duration: '~15 min',
                                        objectives: ['Solve equations of form ax + b = c', 'Isolate the variable', 'Check your solution']
                                    },
                                    {
                                        type: 'concept',
                                        title: 'Solving Linear Equations',
                                        content: '<p>A linear equation has the form ax + b = c, where a, b, and c are numbers and x is the variable we want to find.</p><p>The goal is to isolate x on one side of the equation. Think of it as peeling layers off the variable until it stands alone.</p>',
                                        takeaway: 'To solve for x, perform inverse operations to both sides until x is isolated.'
                                    },
                                    {
                                        type: 'formula',
                                        title: 'The Quadratic Formula',
                                        formula: 'x = (-b ± √(b² - 4ac)) / (2a)',
                                        description: 'For equations of the form ax² + bx + c = 0'
                                    },
                                    {
                                        type: 'example',
                                        title: 'Solving 3x + 7 = 22',
                                        problem: 'Solve for x: 3x + 7 = 22',
                                        steps: [
                                            'Subtract 7 from both sides: 3x = 15',
                                            'Divide both sides by 3: x = 5',
                                            'Check: 3(5) + 7 = 15 + 7 = 22 ✓'
                                        ],
                                        answer: 'x = 5'
                                    },
                                    {
                                        type: 'quiz',
                                        title: 'Solve This Equation',
                                        question: 'Solve for x: 2x - 5 = 11',
                                        options: ['x = 3', 'x = 8', 'x = 16', 'x = 7'],
                                        correct: 1,
                                        explanation: 'Add 5 to both sides: 2x = 16. Then divide by 2: x = 8.'
                                    },
                                    {
                                        type: 'summary',
                                        title: 'You Mastered Linear Equations!',
                                        points: [
                                            'Linear equations have one variable with power 1',
                                            'Use inverse operations to isolate x',
                                            'Always check your answer by substitution',
                                            'Keep equations balanced by doing the same to both sides'
                                        ]
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        name: 'Geometry',
                        lessons: [
                            {
                                id: 'pythagorean',
                                title: 'Pythagorean Theorem',
                                slides: [
                                    {
                                        type: 'title',
                                        title: 'Pythagorean Theorem',
                                        subject: 'math',
                                        duration: '~12 min',
                                        objectives: ['Understand a² + b² = c²', 'Apply to right triangles', 'Calculate hypotenuse and legs']
                                    },
                                    {
                                        type: 'formula',
                                        title: 'Pythagorean Theorem',
                                        formula: 'a² + b² = c²',
                                        description: 'Where c is the hypotenuse, a and b are the legs'
                                    },
                                    {
                                        type: 'example',
                                        title: 'Finding the Hypotenuse',
                                        problem: 'A right triangle has legs of 3 and 4 units. What is the hypotenuse?',
                                        steps: [
                                            'Apply the formula: 3² + 4² = c²',
                                            'Calculate: 9 + 16 = c²',
                                            'Simplify: 25 = c²',
                                            'Take square root: c = 5'
                                        ],
                                        answer: 'The hypotenuse is 5 units'
                                    },
                                    {
                                        type: 'quiz',
                                        title: 'Apply the Theorem',
                                        question: 'A right triangle has legs of 6 and 8. What is the hypotenuse?',
                                        options: ['10', '12', '14', '100'],
                                        correct: 0,
                                        explanation: '6² + 8² = 36 + 64 = 100. √100 = 10. This is a classic 6-8-10 triangle (scaled 3-4-5).'
                                    },
                                    {
                                        type: 'summary',
                                        title: 'Lesson Complete!',
                                        points: [
                                            'a² + b² = c² for right triangles',
                                            'c is always the longest side (hypotenuse)',
                                            'Works for any size right triangle',
                                            'Useful in real-world measurements'
                                        ]
                                    }
                                ]
                            }
                        ]
                    }
                ]
            },
            physics: {
                topics: [
                    {
                        name: 'Mechanics',
                        lessons: [
                            {
                                id: 'newton-laws',
                                title: "Newton's Laws",
                                slides: [
                                    {
                                        type: 'title',
                                        title: "Newton's Laws of Motion",
                                        subject: 'physics',
                                        duration: '~20 min',
                                        objectives: ['Understand the three laws', 'Apply F = ma', 'Recognize action-reaction pairs']
                                    },
                                    {
                                        type: 'concept',
                                        title: 'The Three Laws',
                                        content: '<p><strong>First Law (Inertia):</strong> Objects at rest stay at rest, objects in motion stay in motion unless acted upon by a force.</p><p><strong>Second Law (F=ma):</strong> Force equals mass times acceleration. More force = more acceleration; more mass = less acceleration.</p><p><strong>Third Law:</strong> For every action, there is an equal and opposite reaction.</p>',
                                        takeaway: "Newton's laws describe how objects move and respond to forces."
                                    },
                                    {
                                        type: 'diagram',
                                        diagramType: 'step',
                                        title: 'Action-Reaction Pairs',
                                        steps: [
                                            { title: 'Object A pushes B' },
                                            { title: 'Object B pushes back' },
                                            { title: 'Forces are equal' },
                                            { title: 'Directions opposite' }
                                        ]
                                    },
                                    {
                                        type: 'example',
                                        title: 'Calculate the Force',
                                        problem: 'A 10 kg cart accelerates at 2 m/s². What force is applied?',
                                        steps: [
                                            'Recall F = ma',
                                            'Identify m = 10 kg, a = 2 m/s²',
                                            'Calculate: F = 10 × 2',
                                            'Result: F = 20 Newtons'
                                        ],
                                        answer: 'F = 20 N'
                                    },
                                    {
                                        type: 'quiz',
                                        title: 'Test Your Knowledge',
                                        question: 'If you double the mass but keep the same force, what happens to acceleration?',
                                        options: ['Doubles', 'Stays same', 'Halves', 'Becomes zero'],
                                        correct: 2,
                                        explanation: 'From F = ma, if F is constant and m doubles, a must halve to maintain equality.'
                                    },
                                    {
                                        type: 'summary',
                                        title: 'You Learned Newton\'s Laws!',
                                        points: [
                                            'First law: objects resist changes in motion',
                                            'Second law: F = ma relates force, mass, and acceleration',
                                            'Third law: forces come in equal and opposite pairs',
                                            'These laws govern all mechanical motion'
                                        ]
                                    }
                                ]
                            }
                        ]
                    }
                ]
            },
            history: {
                topics: [
                    {
                        name: 'World War II',
                        lessons: [
                            {
                                id: 'ww2-overview',
                                title: 'WWII Overview',
                                slides: [
                                    {
                                        type: 'title',
                                        title: 'World War II',
                                        subject: 'history',
                                        duration: '~18 min',
                                        objectives: ['Understand the causes', 'Know key events and dates', 'Recognize the impacts']
                                    },
                                    {
                                        type: 'concept',
                                        title: 'Causes of WWII',
                                        content: '<p><strong>Treaty of Versailles:</strong> Harsh terms on Germany after WWI created resentment.</p><p><strong>Economic Crisis:</strong> Great Depression made extremist politics appealing.</p><p><strong>Rise of Fascism:</strong> Mussolini in Italy, Hitler in Germany, militarists in Japan sought expansion.</p><p><strong>Appeasement:</strong> Allied powers initially gave in to demands, hoping to avoid war.</p>',
                                        takeaway: 'WWII resulted from unresolved WWI issues combined with economic crisis and aggressive nationalism.'
                                    },
                                    {
                                        type: 'timeline',
                                        title: 'Key Events',
                                        events: [
                                            { year: '1939', title: 'War Begins', description: 'Germany invades Poland', major: true },
                                            { year: '1941', title: 'Pearl Harbor', description: 'US enters the war', major: true },
                                            { year: '1944', title: 'D-Day', description: 'Allied invasion of France', major: true },
                                            { year: '1945', title: 'War Ends', description: 'Germany surrenders, atomic bombs on Japan', major: true }
                                        ]
                                    },
                                    {
                                        type: 'table',
                                        title: 'Key Leaders',
                                        headers: ['Leader', 'Country', 'Role'],
                                        data: [
                                            ['Winston Churchill', 'United Kingdom', 'Prime Minister'],
                                            ['Franklin D. Roosevelt', 'United States', 'President'],
                                            ['Joseph Stalin', 'Soviet Union', 'Premier'],
                                            ['Adolf Hitler', 'Germany', 'Fuhrer'],
                                            ['Hideki Tojo', 'Japan', 'Prime Minister']
                                        ]
                                    },
                                    {
                                        type: 'quiz',
                                        title: 'Quick Review',
                                        question: 'What event directly caused the United States to enter WWII?',
                                        options: ['D-Day invasion', 'Attack on Pearl Harbor', 'German invasion of Poland', 'Battle of Britain'],
                                        correct: 1,
                                        explanation: 'Japan attacked Pearl Harbor on December 7, 1941, bringing the US into the war.'
                                    },
                                    {
                                        type: 'summary',
                                        title: 'WWII Summary',
                                        points: [
                                            '1939-1945: deadliest conflict in human history',
                                            'Axis vs Allied powers across multiple theaters',
                                            'Ended with atomic bombs and 70-85 million deaths',
                                            'Led to United Nations and Cold War era'
                                        ]
                                    }
                                ]
                            }
                        ]
                    }
                ]
            },
            biology: {
                topics: [
                    {
                        name: 'Cell Biology',
                        lessons: [
                            {
                                id: 'cell-structure',
                                title: 'Cell Structure',
                                slides: [
                                    {
                                        type: 'title',
                                        title: 'Cell Structure',
                                        subject: 'biology',
                                        duration: '~15 min',
                                        objectives: ['Know cell parts', 'Understand organelle functions', 'Compare plant and animal cells']
                                    },
                                    {
                                        type: 'concept',
                                        title: 'The Cell',
                                        content: '<p>Cells are the fundamental units of life. All living things are made of cells, and cells come only from other cells.</p><p>Two main types: <strong>Prokaryotic</strong> (no nucleus, bacteria) and <strong>Eukaryotic</strong> (has nucleus, plants, animals, fungi).</p>',
                                        takeaway: 'Cells are like tiny factories with specialized departments (organelles) performing specific jobs.'
                                    },
                                    {
                                        type: 'diagram',
                                        diagramType: 'step',
                                        title: 'Organelle Functions',
                                        steps: [
                                            { title: 'Nucleus - DNA storage' },
                                            { title: 'Mitochondria - Energy' },
                                            { title: 'Ribosomes - Protein synthesis' },
                                            { title: 'Cell membrane - Protection' }
                                        ]
                                    },
                                    {
                                        type: 'quiz',
                                        title: 'Identify the Organelle',
                                        question: 'Which organelle produces energy for the cell?',
                                        options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Vacuole'],
                                        correct: 1,
                                        explanation: 'Mitochondria are the "powerhouses" of the cell, converting glucose and oxygen into ATP energy.'
                                    },
                                    {
                                        type: 'summary',
                                        title: 'Cell Biology Complete!',
                                        points: [
                                            'Cells are the basic units of life',
                                            'Organelles perform specialized functions',
                                            'Mitochondria make energy, nucleus stores DNA',
                                            'Cell theory: all life is made of cells'
                                        ]
                                    }
                                ]
                            }
                        ]
                    }
                ]
            },
            chemistry: {
                topics: [
                    {
                        name: 'Periodic Table',
                        lessons: [
                            {
                                id: 'periodic-table',
                                title: 'Periodic Table',
                                slides: [
                                    {
                                        type: 'title',
                                        title: 'The Periodic Table',
                                        subject: 'chemistry',
                                        duration: '~15 min',
                                        objectives: ['Read the periodic table', 'Know groups and periods', 'Understand element properties']
                                    },
                                    {
                                        type: 'concept',
                                        title: 'Periodic Table Organization',
                                        content: '<p><strong>Periods (rows):</strong> Elements have the same number of electron shells.</p><p><strong>Groups (columns):</strong> Elements have similar chemical properties because they have the same number of valence electrons.</p><p><strong>Metals, Non-metals, Metalloids:</strong> The staircase line separates metals (left) from non-metals (right).</p>',
                                        takeaway: 'The periodic table arranges elements by atomic number, revealing patterns that predict their behavior.'
                                    },
                                    {
                                        type: 'quiz',
                                        title: 'Periodic Table Quiz',
                                        question: 'Elements in the same group (column) have similar properties because they have the same number of:',
                                        options: ['Protons', 'Neutrons', 'Valence electrons', 'Electron shells'],
                                        correct: 2,
                                        explanation: 'Valence electrons determine chemical bonding and reactivity, so elements with the same number have similar chemical properties.'
                                    },
                                    {
                                        type: 'summary',
                                        title: 'Periodic Table Mastered!',
                                        points: [
                                            'Elements arranged by increasing atomic number',
                                            'Groups (columns) have similar properties',
                                            'Periods (rows) show electron shells',
                                            'Trends help predict element behavior'
                                        ]
                                    }
                                ]
                            }
                        ]
                    }
                ]
            },
            geography: {
                topics: [
                    {
                        name: 'Climate',
                        lessons: [
                            {
                                id: 'climate-zones',
                                title: 'Climate Zones',
                                slides: [
                                    {
                                        type: 'title',
                                        title: 'Climate Zones',
                                        subject: 'geography',
                                        duration: '~12 min',
                                        objectives: ['Know the major climate zones', 'Understand latitude effect', 'Recognize climate patterns']
                                    },
                                    {
                                        type: 'table',
                                        title: 'Major Climate Zones',
                                        headers: ['Zone', 'Latitude', 'Characteristics'],
                                        data: [
                                            ['Tropical', '0°-23.5°', 'Hot, wet, rainforests'],
                                            ['Dry', '15°-35°', 'Deserts, arid'],
                                            ['Temperate', '23.5°-66.5°', 'Four seasons'],
                                            ['Continental', '40°-70°', 'Large temperature range'],
                                            ['Polar', '66.5°-90°', 'Ice, cold year-round']
                                        ]
                                    },
                                    {
                                        type: 'quiz',
                                        title: 'Climate Quiz',
                                        question: 'Why are the tropics hot year-round?',
                                        options: ['More sunlight hours', 'Direct sun rays', 'Ocean currents', 'Higher elevation'],
                                        correct: 1,
                                        explanation: 'The sun\'s rays hit the tropics (near equator) most directly, concentrating heat energy.'
                                    },
                                    {
                                        type: 'summary',
                                        title: 'Climate Zones Complete!',
                                        points: [
                                            'Tropical: equator, hot and wet',
                                            'Dry: deserts, near 30° latitude',
                                            'Temperate: four seasons, mid-latitudes',
                                            'Polar: cold, near poles'
                                        ]
                                    }
                                ]
                            }
                        ]
                    }
                ]
            },
            literature: {
                topics: [
                    {
                        name: 'Story Structure',
                        lessons: [
                            {
                                id: 'story-structure',
                                title: 'Story Structure',
                                slides: [
                                    {
                                        type: 'title',
                                        title: 'Story Structure',
                                        subject: 'literature',
                                        duration: '~12 min',
                                        objectives: ['Understand narrative arc', 'Identify plot elements', 'Analyze story structure']
                                    },
                                    {
                                        type: 'concept',
                                        title: 'The Story Arc',
                                        content: '<p><strong>Exposition:</strong> Introduces characters, setting, and initial situation.</p><p><strong>Rising Action:</strong> Conflict develops, complications arise, tension builds.</p><p><strong>Climax:</strong> Turning point, highest tension, protagonist faces main challenge.</p><p><strong>Falling Action:</strong> Consequences of climax unfold, loose ends begin to resolve.</p><p><strong>Resolution:</strong> Conflicts resolved, new normal established.</p>',
                                        takeaway: 'Stories follow a predictable arc that builds tension toward a climax and then resolves.'
                                    },
                                    {
                                        type: 'diagram',
                                        diagramType: 'step',
                                        title: 'Story Structure',
                                        steps: [
                                            { title: 'Exposition - Setup' },
                                            { title: 'Rising Action - Build' },
                                            { title: 'Climax - Peak' },
                                            { title: 'Falling Action - Unwind' },
                                            { title: 'Resolution - End' }
                                        ]
                                    },
                                    {
                                        type: 'quiz',
                                        title: 'Story Structure Quiz',
                                        question: 'What is the turning point of a story called?',
                                        options: ['Exposition', 'Climax', 'Resolution', 'Falling action'],
                                        correct: 1,
                                        explanation: 'The climax is the moment of highest tension when the protagonist faces their greatest challenge.'
                                    },
                                    {
                                        type: 'summary',
                                        title: 'Story Structure Complete!',
                                        points: [
                                            'Exposition: introduce characters and setting',
                                            'Rising action: build tension and conflict',
                                            'Climax: turning point, highest tension',
                                            'Resolution: conflicts resolved'
                                        ]
                                    }
                                ]
                            }
                        ]
                    }
                ]
            },
            cs: {
                topics: [
                    {
                        name: 'Internet',
                        lessons: [
                            {
                                id: 'how-internet-works',
                                title: 'How Internet Works',
                                slides: [
                                    {
                                        type: 'title',
                                        title: 'How the Internet Works',
                                        subject: 'cs',
                                        duration: '~15 min',
                                        objectives: ['Understand packets', 'Know client-server model', 'Learn basic networking']
                                    },
                                    {
                                        type: 'concept',
                                        title: 'The Internet',
                                        content: '<p>The Internet is a <strong>network of networks</strong> — millions of computers connected worldwide.</p><p>Data travels in <strong>packets</strong> (small chunks) that find their way through routers (like postal sorting centers).</p><p><strong>Client-Server Model:</strong> Your device (client) requests data from servers that store websites, videos, etc.</p>',
                                        takeaway: 'The internet routes packets of data between computers using standardized protocols.'
                                    },
                                    {
                                        type: 'diagram',
                                        diagramType: 'step',
                                        title: 'Request Flow',
                                        steps: [
                                            { title: 'Browser sends request' },
                                            { title: 'DNS finds server IP' },
                                            { title: 'Server processes request' },
                                            { title: 'Server sends response' },
                                            { title: 'Browser displays page' }
                                        ]
                                    },
                                    {
                                        type: 'quiz',
                                        title: 'Internet Quiz',
                                        question: 'What does a router do?',
                                        options: ['Stores websites', 'Directs data packets', 'Creates content', 'Monitors security'],
                                        correct: 1,
                                        explanation: 'Routers direct (route) data packets between networks, finding the best path for each packet.'
                                    },
                                    {
                                        type: 'summary',
                                        title: 'Internet Basics Complete!',
                                        points: [
                                            'Internet is a network of networks',
                                            'Data travels in packets',
                                            'Client requests, server responds',
                                            'Routers direct traffic between networks'
                                        ]
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };

        // Gamification state
        let gamification = {
            xp: 0,
            level: 0,
            levelNames: ['Student', 'Scholar', 'Expert', 'Professor'],
            levelThresholds: [0, 100, 300, 600],
            completedLessons: {},
            currentSession: {
                startTime: null,
                timerInterval: null,
                totalSlides: 0,
                currentSlide: 0,
                currentLesson: null
            }
        };

        // Dashboard state
        let dashboardState = {
            isOpen: false,
            currentSubject: null,
            currentTopic: null,
            currentLesson: null,
            currentSlideIndex: 0,
            qaHistory: [],
            isVoiceMode: false,
            professorState: 'idle' // idle, listening, speaking, thinking
        };

        // DOM Elements for dashboard
        const openClassroomBtn = document.getElementById('openClassroomBtn');
        const teacherDashboard = document.getElementById('teacherDashboard');
        const backToChatBtn = document.getElementById('backToChatBtn');
        const subjectTabs = document.getElementById('subjectTabs');
        const lessonTree = document.getElementById('lessonTree');
        const slideContainer = document.getElementById('slideContainer');
        const slideNavigation = document.getElementById('slideNavigation');
        const prevSlideBtn = document.getElementById('prevSlideBtn');
        const nextSlideBtn = document.getElementById('nextSlideBtn');
        const slideCounter = document.getElementById('slideCounter');
        const currentLessonTitle = document.getElementById('currentLessonTitle');
        const lessonProgress = document.getElementById('lessonProgress');
        const progressText = document.getElementById('progressText');
        const progressFill = document.getElementById('progressFill');
        const sessionTimer = document.getElementById('sessionTimer');
        const levelBadge = document.getElementById('levelBadge');
        const levelText = document.getElementById('levelText');
        const professorAvatar = document.getElementById('professorAvatar');
        const professorStatus = document.getElementById('professorStatus');
        const professorSoundWaves = document.getElementById('professorSoundWaves');
        const professorWaveformBars = document.getElementById('professorWaveformBars');
        const qaTranscript = document.getElementById('qaTranscript');
        const qaInput = document.getElementById('qaInput');
        const qaSendBtn = document.getElementById('qaSendBtn');
        const qaMicBtn = document.getElementById('qaMicBtn');
        const settingsPopover = document.getElementById('settingsPopover');
        const dashboardSettingsBtn = document.getElementById('dashboardSettingsBtn');
        const dashboardVoiceBtn = document.getElementById('dashboardVoiceBtn');

        // Initialize Teacher Dashboard
        function initTeacherDashboard() {
            openClassroomBtn.addEventListener('click', openDashboard);
            backToChatBtn.addEventListener('click', closeDashboard);
            
            prevSlideBtn.addEventListener('click', () => navigateSlide(-1));
            nextSlideBtn.addEventListener('click', () => navigateSlide(1));
            
            dashboardSettingsBtn.addEventListener('click', toggleSettings);
            dashboardVoiceBtn.addEventListener('click', toggleDashboardVoice);
            
            qaSendBtn.addEventListener('click', sendQAQuestion);
            qaInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') sendQAQuestion();
            });
            
            if (isSpeechRecognitionSupported) {
                qaMicBtn.addEventListener('click', toggleQAMic);
            } else {
                qaMicBtn.style.display = 'none';
            }

            // Voice pill selection
            document.querySelectorAll('.voice-pill').forEach(pill => {
                pill.addEventListener('click', () => {
                    document.querySelectorAll('.voice-pill').forEach(p => p.classList.remove('active'));
                    pill.classList.add('active');
                    selectVoiceByName(pill.dataset.voice);
                });
            });

            // Keyboard shortcuts
            document.addEventListener('keydown', handleDashboardKeyboard);
            
            // Close settings when clicking outside
            document.addEventListener('click', (e) => {
                if (!settingsPopover.contains(e.target) && !dashboardSettingsBtn.contains(e.target)) {
                    settingsPopover.style.display = 'none';
                }
            });

            // Speed buttons in settings
            document.querySelectorAll('#settingsPopover .speed-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    document.querySelectorAll('#settingsPopover .speed-btn').forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    voiceSession.speechRate = parseFloat(btn.dataset.speed);
                });
            });

            // Voice selector in settings
            document.getElementById('dashboardVoiceSelector').addEventListener('change', (e) => {
                selectVoiceByName(e.target.value);
            });
        }

        function openDashboard() {
            dashboardState.isOpen = true;
            teacherDashboard.style.display = 'flex';
            teacherDashboard.classList.remove('exiting');
            
            // Start session timer
            gamification.currentSession.startTime = Date.now();
            startSessionTimer();
            
            // Render subject tabs
            renderSubjectTabs();
            
            // Select first subject by default
            selectSubject(subjects[0].id);
            
            // Welcome message
            setTimeout(() => {
                speakDashboardText("Welcome to Professor Crow's AI Classroom. Select a subject and lesson to begin learning.");
            }, 500);
            
            lucide.createIcons();
        }

        function closeDashboard() {
            dashboardState.isOpen = false;
            teacherDashboard.classList.add('exiting');
            
            // Stop timer
            stopSessionTimer();
            
            // Stop any speech
            synthesis.cancel();
            
            setTimeout(() => {
                teacherDashboard.style.display = 'none';
            }, 400);
        }

        function renderSubjectTabs() {
            subjectTabs.innerHTML = subjects.map(subject => `
                <div class="subject-tab" data-subject="${subject.id}" style="--subject-color: ${subject.color}">
                    <i data-lucide="${subject.lucideIcon}" class="subject-icon" style="width:18px;height:18px;"></i>
                    <span class="subject-label">${subject.name}</span>
                    <div class="subject-color-dot" style="background:${subject.color}"></div>
                </div>
            `).join('');
            
            subjectTabs.querySelectorAll('.subject-tab').forEach(tab => {
                tab.addEventListener('click', () => selectSubject(tab.dataset.subject));
            });
        }

        function selectSubject(subjectId) {
            dashboardState.currentSubject = subjectId;
            
            // Update active tab
            subjectTabs.querySelectorAll('.subject-tab').forEach(tab => {
                tab.classList.toggle('active', tab.dataset.subject === subjectId);
            });
            
            // Render lesson tree
            renderLessonTree(subjectId);
            
            // Clear current slide
            slideContainer.innerHTML = `
                <div class="slide title-slide">
                    <h2>Select a Lesson</h2>
                    <div class="subject-badge">
                        <i data-lucide="${subjects.find(s => s.id === subjectId).lucideIcon}" style="width:20px;height:20px;"></i>
                        <span>${subjects.find(s => s.id === subjectId).name}</span>
                    </div>
                    <p class="duration">Choose a lesson from the left panel to begin learning</p>
                </div>
            `;
            slideNavigation.style.display = 'none';
            currentLessonTitle.textContent = subjects.find(s => s.id === subjectId).name;
            
            lucide.createIcons();
        }

        function renderLessonTree(subjectId) {
            const subjectData = lessonsData[subjectId];
            if (!subjectData || !subjectData.topics) {
                lessonTree.innerHTML = '<p style="padding:16px;color:var(--text-secondary);font-size:13px;">Lessons coming soon...</p>';
                return;
            }
            
            lessonTree.innerHTML = subjectData.topics.map((topic, topicIndex) => {
                const hasLessons = topic.lessons && topic.lessons.length > 0;
                return `
                    <div class="topic-group">
                        <div class="topic-header" data-topic="${topicIndex}">
                            <span class="topic-toggle">▼</span>
                            <span class="topic-name">${topic.name}</span>
                        </div>
                        <div class="topic-lessons">
                            ${hasLessons ? topic.lessons.map((lesson, lessonIndex) => {
                                const lessonId = `${subjectId}-${topicIndex}-${lessonIndex}`;
                                const isCompleted = gamification.completedLessons[lessonId];
                                const stars = isCompleted ? gamification.completedLessons[lessonId].stars : 0;
                                
                                return `
                                    <div class="lesson-item" data-topic="${topicIndex}" data-lesson="${lessonIndex}">
                                        <span>${lesson.title}</span>
                                        ${isCompleted ? `
                                            <div class="lesson-stars">
                                                ${[1,2,3,4,5].map(s => `<span class="lesson-star ${s <= stars ? '' : 'empty'}">★</span>`).join('')}
                                            </div>
                                        ` : '<span class="lesson-status">▶</span>'}
                                    </div>
                                `;
                            }).join('') : '<p style="padding:8px;color:var(--text-tertiary);font-size:12px;">No lessons yet</p>'}
                        </div>
                    </div>
                `;
            }).join('');
            
            // Add event listeners
            lessonTree.querySelectorAll('.topic-header').forEach(header => {
                header.addEventListener('click', () => {
                    const lessons = header.nextElementSibling;
                    lessons.classList.toggle('collapsed');
                    header.querySelector('.topic-toggle').textContent = lessons.classList.contains('collapsed') ? '▶' : '▼';
                });
            });
            
            lessonTree.querySelectorAll('.lesson-item').forEach(item => {
                item.addEventListener('click', () => {
                    const topicIndex = parseInt(item.dataset.topic);
                    const lessonIndex = parseInt(item.dataset.lesson);
                    loadLesson(subjectId, topicIndex, lessonIndex);
                });
            });
        }

        function loadLesson(subjectId, topicIndex, lessonIndex) {
            const lesson = lessonsData[subjectId].topics[topicIndex].lessons[lessonIndex];
            dashboardState.currentLesson = lesson;
            dashboardState.currentSlideIndex = 0;
            dashboardState.currentTopic = topicIndex;
            
            // Update lesson tree UI
            lessonTree.querySelectorAll('.lesson-item').forEach(item => {
                item.classList.remove('current');
            });
            const currentItem = lessonTree.querySelector(`[data-topic="${topicIndex}"][data-lesson="${lessonIndex}"]`);
            if (currentItem) currentItem.classList.add('current');
            
            // Update header
            currentLessonTitle.textContent = lesson.title;
            gamification.currentSession.totalSlides = lesson.slides.length;
            updateProgress();
            
            // Render first slide
            renderSlide(0);
            slideNavigation.style.display = 'flex';
            
            // Update XP for starting lesson
            addXP(10);
        }

        function renderSlide(index) {
            const lesson = dashboardState.currentLesson;
            if (!lesson || !lesson.slides[index]) return;
            
            const slide = lesson.slides[index];
            const subject = subjects.find(s => s.id === dashboardState.currentSubject);
            
            let slideHTML = '<div class="slide">';
            
            switch (slide.type) {
                case 'title':
                    slideHTML += `
                        <div class="title-slide">
                            <h2>${slide.title}</h2>
                            <div class="subject-badge" style="--subject-color:${subject.color}">
                                <i data-lucide="${subject.lucideIcon}" style="width:20px;height:20px;"></i>
                                <span>${subject.name}</span>
                            </div>
                            <p class="duration">${slide.duration}</p>
                            <div class="objectives">
                                <h4>Learning Objectives</h4>
                                <ul>
                                    ${slide.objectives.map(obj => `<li>${obj}</li>`).join('')}
                                </ul>
                            </div>
                            <button class="begin-lesson-btn" onclick="navigateSlide(1)">
                                Begin Lesson
                                <i data-lucide="arrow-right" style="width:18px;height:18px;"></i>
                            </button>
                        </div>
                    `;
                    break;
                    
                case 'concept':
                    slideHTML += `
                        <div class="concept-slide">
                            <h3>${slide.title}</h3>
                            <div class="concept-content">${slide.content}</div>
                            <div class="key-takeaway">${slide.takeaway}</div>
                        </div>
                    `;
                    break;
                    
                case 'formula':
                    slideHTML += `
                        <div class="concept-slide">
                            <h3>${slide.title}</h3>
                            <div class="formula-card">
                                <div class="formula-header">${slide.description}</div>
                                <div class="formula-display">${renderFormula(slide.formula)}</div>
                            </div>
                        </div>
                    `;
                    break;
                    
                case 'example':
                    slideHTML += `
                        <div class="example-slide">
                            <h3><i data-lucide="lightbulb" style="width:24px;height:24px;color:var(--crow-gold)"></i> ${slide.title}</h3>
                            <div class="problem-box">
                                <h4>Problem</h4>
                                <p>${slide.problem}</p>
                            </div>
                            <div class="solution-steps">
                                ${slide.steps.map((step, i) => `
                                    <div class="solution-step ${i > 0 ? 'hidden' : ''}" data-step="${i}">
                                        <div class="step-check">${i + 1}</div>
                                        <div class="step-content">${step}</div>
                                    </div>
                                `).join('')}
                            </div>
                            <button class="next-step-btn" onclick="revealNextStep(this)">Next Step</button>
                            <div class="final-answer hidden">
                                <i data-lucide="check-circle" class="answer-icon" style="width:20px;height:20px;"></i>
                                <span class="answer-text">${slide.answer}</span>
                            </div>
                        </div>
                    `;
                    break;
                    
                case 'quiz':
                    slideHTML += `
                        <div class="quiz-slide">
                            <h3>${slide.title}</h3>
                            <div class="quiz-question">${slide.question}</div>
                            <div class="quiz-options">
                                ${slide.options.map((opt, i) => `
                                    <button class="quiz-option" data-index="${i}" onclick="selectQuizOption(this, ${i}, ${slide.correct})">
                                        ${opt}
                                    </button>
                                `).join('')}
                            </div>
                            <div class="quiz-explanation hidden">
                                <h4>Explanation</h4>
                                <p>${slide.explanation}</p>
                            </div>
                        </div>
                    `;
                    break;
                    
                case 'summary':
                    const lessonId = `${dashboardState.currentSubject}-${dashboardState.currentTopic}-${lessonsData[dashboardState.currentSubject].topics[dashboardState.currentTopic].lessons.findIndex(l => l === dashboardState.currentLesson)}`;
                    const isCompleted = gamification.completedLessons[lessonId];
                    const score = isCompleted ? isCompleted.score : Math.floor(Math.random() * 5) + 1;
                    
                    slideHTML += `
                        <div class="summary-slide">
                            <h2>${slide.title}</h2>
                            <div class="key-points">
                                <h4>What You Learned</h4>
                                ${slide.points.map(point => `
                                    <div class="key-point">
                                        <div class="key-point-icon">
                                            <i data-lucide="check" style="width:16px;height:16px;"></i>
                                        </div>
                                        <span class="key-point-text">${point}</span>
                                    </div>
                                `).join('')}
                            </div>
                            <div class="score-badge">
                                <div class="score-text">Lesson Complete!</div>
                                <div class="star-rating">
                                    ${[1,2,3,4,5].map(s => `<span class="star ${s <= score ? 'filled' : ''}">★</span>`).join('')}
                                </div>
                            </div>
                            <div class="summary-actions">
                                <button class="summary-btn primary" onclick="nextLesson()">Next Lesson →</button>
                                <button class="summary-btn secondary" onclick="reviewLesson()">Review Again</button>
                            </div>
                        </div>
                    `;
                    
                    // Mark lesson as completed
                    if (!gamification.completedLessons[lessonId]) {
                        gamification.completedLessons[lessonId] = { stars: score, completedAt: Date.now() };
                        addXP(25); // Bonus for completing
                        setTimeout(() => triggerConfetti(), 500);
                    }
                    break;
                    
                case 'timeline':
                    slideHTML += `
                        <div class="concept-slide">
                            <h3>${slide.title}</h3>
                            <div class="timeline-component">
                                <div class="timeline-track">
                                    ${slide.events.map(event => `
                                        <div class="timeline-event">
                                            <div class="timeline-card">
                                                <div class="timeline-year">${event.year}</div>
                                                <div class="timeline-title">${event.title}</div>
                                            </div>
                                            <div class="timeline-dot ${event.major ? 'major' : ''}"></div>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                        </div>
                    `;
                    break;
                    
                case 'table':
                    slideHTML += `
                        <div class="concept-slide">
                            <h3>${slide.title}</h3>
                            <div class="data-table-container">
                                <input type="text" class="data-table-search" placeholder="Search..." onkeyup="filterTable(this)">
                                <table class="data-table">
                                    <thead>
                                        <tr>${slide.headers.map(h => `<th onclick="sortTable(this)">${h}</th>`).join('')}</tr>
                                    </thead>
                                    <tbody>
                                        ${slide.data.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    `;
                    break;
                    
                case 'diagram':
                    if (slide.diagramType === 'step') {
                        slideHTML += `
                            <div class="concept-slide">
                                <h3>${slide.title}</h3>
                                <div class="step-diagram">
                                    ${slide.steps.map((step, i) => `
                                        <div class="step-box">
                                            <div class="step-number">${i + 1}</div>
                                            <div class="step-title">${step.title}</div>
                                        </div>
                                        ${i < slide.steps.length - 1 ? '<span class="step-arrow">→</span>' : ''}
                                    `).join('')}
                                </div>
                            </div>
                        `;
                    }
                    break;
            }
            
            slideHTML += '</div>';
            slideContainer.innerHTML = slideHTML;
            slideContainer.scrollTop = 0;
            
            updateSlideCounter();
            lucide.createIcons();
            
            // Speak slide content if voice mode is on
            if (dashboardState.isVoiceMode && slide.type !== 'quiz') {
                const textToSpeak = slide.title + '. ' + (slide.content ? slide.content.replace(/<[^>]+>/g, '') : '');
                speakDashboardText(textToSpeak);
            }
        }

        function renderFormula(formula) {
            // Simple formula renderer - replace common patterns with styled HTML
            return formula
                .replace(/([a-z])²/g, '$1<sup>2</sup>')
                .replace(/√/g, '<span style="color:var(--crow-gold)">√</span>')
                .replace(/([\+\-\=])/g, '<span class="formula-operator">$1</span>');
        }

        function navigateSlide(direction) {
            const lesson = dashboardState.currentLesson;
            if (!lesson) return;
            
            const newIndex = dashboardState.currentSlideIndex + direction;
            if (newIndex >= 0 && newIndex < lesson.slides.length) {
                dashboardState.currentSlideIndex = newIndex;
                gamification.currentSession.currentSlide = newIndex;
                renderSlide(newIndex);
                updateProgress();
                
                // Add XP for completing slide
                if (direction > 0) addXP(10);
            }
        }

        function updateSlideCounter() {
            const lesson = dashboardState.currentLesson;
            if (!lesson) return;
            slideCounter.textContent = `Slide ${dashboardState.currentSlideIndex + 1} / ${lesson.slides.length}`;
            prevSlideBtn.disabled = dashboardState.currentSlideIndex === 0;
            nextSlideBtn.disabled = dashboardState.currentSlideIndex === lesson.slides.length - 1;
        }

        function updateProgress() {
            const lesson = dashboardState.currentLesson;
            if (!lesson) {
                progressText.textContent = 'Lesson 0 of 0';
                progressFill.style.width = '0%';
                return;
            }
            
            const current = dashboardState.currentSlideIndex + 1;
            const total = lesson.slides.length;
            const percent = (current / total) * 100;
            
            progressText.textContent = `Slide ${current} of ${total}`;
            progressFill.style.width = `${percent}%`;
        }

        function revealNextStep(btn) {
            const hiddenSteps = btn.parentElement.querySelectorAll('.solution-step.hidden');
            if (hiddenSteps.length > 0) {
                hiddenSteps[0].classList.remove('hidden');
            }
            if (hiddenSteps.length <= 1) {
                btn.style.display = 'none';
                btn.parentElement.querySelector('.final-answer').classList.remove('hidden');
            }
        }

        function selectQuizOption(btn, selected, correct) {
            const options = btn.parentElement.querySelectorAll('.quiz-option');
            const explanation = btn.parentElement.nextElementSibling;
            
            options.forEach((opt, i) => {
                opt.disabled = true;
                if (i === correct) {
                    opt.classList.add('reveal-correct');
                }
            });
            
            if (selected === correct) {
                btn.classList.add('selected-correct');
                triggerConfetti();
                addXP(25);
            } else {
                btn.classList.add('selected-wrong');
            }
            
            explanation.classList.remove('hidden');
        }

        function nextLesson() {
            // Find next lesson
            const subject = lessonsData[dashboardState.currentSubject];
            if (!subject) return;
            
            let foundCurrent = false;
            for (let topic of subject.topics) {
                for (let lesson of topic.lessons) {
                    if (foundCurrent) {
                        loadLesson(dashboardState.currentSubject, subject.topics.indexOf(topic), topic.lessons.indexOf(lesson));
                        return;
                    }
                    if (lesson === dashboardState.currentLesson) {
                        foundCurrent = true;
                    }
                }
            }
            
            // No more lessons
            selectSubject(dashboardState.currentSubject);
        }

        function reviewLesson() {
            dashboardState.currentSlideIndex = 0;
            renderSlide(0);
            updateProgress();
        }

        function filterTable(input) {
            const filter = input.value.toLowerCase();
            const table = input.nextElementSibling;
            const rows = table.querySelectorAll('tbody tr');
            
            rows.forEach(row => {
                const text = row.textContent.toLowerCase();
                row.style.display = text.includes(filter) ? '' : 'none';
            });
        }

        function sortTable(th) {
            const table = th.closest('table');
            const tbody = table.querySelector('tbody');
            const rows = Array.from(tbody.querySelectorAll('tr'));
            const index = Array.from(th.parentElement.children).indexOf(th);
            
            rows.sort((a, b) => {
                const aVal = a.children[index].textContent;
                const bVal = b.children[index].textContent;
                return aVal.localeCompare(bVal);
            });
            
            rows.forEach(row => tbody.appendChild(row));
        }

        function addXP(amount) {
            gamification.xp += amount;
            
            // Check for level up
            const oldLevel = gamification.level;
            for (let i = gamification.levelThresholds.length - 1; i >= 0; i--) {
                if (gamification.xp >= gamification.levelThresholds[i]) {
                    gamification.level = i;
                    break;
                }
            }
            
            // Update UI
            levelText.textContent = gamification.levelNames[gamification.level];
            
            // Level up animation
            if (gamification.level > oldLevel) {
                levelBadge.classList.add('level-up');
                setTimeout(() => levelBadge.classList.remove('level-up'), 1000);
                speakDashboardText(`Congratulations! You've reached level ${gamification.levelNames[gamification.level]}!`);
            }
        }

        function startSessionTimer() {
            stopSessionTimer();
            gamification.currentSession.timerInterval = setInterval(() => {
                const elapsed = Math.floor((Date.now() - gamification.currentSession.startTime) / 1000);
                const minutes = Math.floor(elapsed / 60).toString().padStart(2, '0');
                const seconds = (elapsed % 60).toString().padStart(2, '0');
                sessionTimer.textContent = `${minutes}:${seconds}`;
            }, 1000);
        }

        function stopSessionTimer() {
            if (gamification.currentSession.timerInterval) {
                clearInterval(gamification.currentSession.timerInterval);
            }
        }

        function speakDashboardText(text) {
            if (!isSpeechSynthesisSupported || voiceSession.isMuted) return;
            
            synthesis.cancel(); // Stop any current speech
            
            const cleanText = text.replace(/<[^>]+>/g, '');
            const utterance = new SpeechSynthesisUtterance(cleanText);
            utterance.rate = voiceSession.speechRate;
            utterance.pitch = 1.0;
            utterance.volume = 1.0;
            
            if (currentVoice) utterance.voice = currentVoice;
            
            utterance.onstart = () => {
                setProfessorState('speaking');
            };
            
            utterance.onend = () => {
                setProfessorState('idle');
            };
            
            synthesis.speak(utterance);
        }

        function setProfessorState(state) {
            dashboardState.professorState = state;
            professorAvatar.className = 'professor-avatar-container';
            professorSoundWaves.classList.remove('active');
            professorWaveformBars.classList.remove('active');
            professorStatus.className = 'professor-status';
            
            switch (state) {
                case 'idle':
                    professorAvatar.classList.add('idle');
                    professorStatus.textContent = 'Ready to teach';
                    break;
                case 'listening':
                    professorAvatar.classList.add('listening');
                    professorSoundWaves.classList.add('active');
                    professorStatus.textContent = 'Listening...';
                    professorStatus.classList.add('listening');
                    break;
                case 'speaking':
                    professorAvatar.classList.add('speaking');
                    professorWaveformBars.classList.add('active');
                    professorStatus.textContent = 'Speaking...';
                    professorStatus.classList.add('speaking');
                    break;
                case 'thinking':
                    professorAvatar.classList.add('processing');
                    professorStatus.textContent = 'Thinking';
                    professorStatus.classList.add('thinking');
                    break;
            }
        }

        function toggleDashboardVoice() {
            dashboardState.isVoiceMode = !dashboardState.isVoiceMode;
            dashboardVoiceBtn.classList.toggle('active', dashboardState.isVoiceMode);
        }

        function toggleSettings() {
            settingsPopover.style.display = settingsPopover.style.display === 'none' ? 'block' : 'none';
        }

        function sendQAQuestion() {
            const text = qaInput.value.trim();
            if (!text) return;
            
            // Add question to transcript
            const exchange = document.createElement('div');
            exchange.className = 'qa-exchange';
            exchange.innerHTML = `
                <div class="qa-question">${escapeHtml(text)}</div>
            `;
            qaTranscript.appendChild(exchange);
            qaTranscript.scrollTop = qaTranscript.scrollHeight;
            
            // Clear input
            qaInput.value = '';
            
            // Process and respond
            setProfessorState('thinking');
            
            setTimeout(() => {
                // Find subject-aware response
                const subjectId = dashboardState.currentSubject;
                const responses = subjectId && subjectResponses[subjectId] ? subjectResponses[subjectId] : subjectResponses.general;
                const response = responses[Math.floor(Math.random() * responses.length)];
                
                // Add answer to exchange
                const answerDiv = document.createElement('div');
                answerDiv.className = 'qa-answer';
                answerDiv.textContent = response;
                exchange.appendChild(answerDiv);
                qaTranscript.scrollTop = qaTranscript.scrollHeight;
                
                // Speak if voice mode on
                if (dashboardState.isVoiceMode) {
                    speakDashboardText(response);
                } else {
                    setProfessorState('idle');
                }
            }, 1000);
        }

        function toggleQAMic() {
            if (dashboardState.professorState === 'listening') {
                stopListening();
                setProfessorState('idle');
                qaMicBtn.classList.remove('listening');
            } else {
                try {
                    recognition.start();
                    setProfessorState('listening');
                    qaMicBtn.classList.add('listening');
                } catch (e) {
                    console.error('Speech recognition error:', e);
                }
            }
        }

        function handleDashboardKeyboard(e) {
            if (!dashboardState.isOpen) return;
            
            switch (e.key) {
                case 'Escape':
                    closeDashboard();
                    break;
                case 'ArrowLeft':
                    navigateSlide(-1);
                    break;
                case 'ArrowRight':
                case ' ':
                    navigateSlide(1);
                    break;
                case 'm':
                case 'M':
                    toggleQAMic();
                    break;
            }
        }

        function triggerConfetti() {
            const container = document.getElementById('confettiContainer');
            for (let i = 0; i < 50; i++) {
                const confetti = document.createElement('div');
                confetti.className = 'confetti';
                confetti.style.left = Math.random() * 100 + '%';
                confetti.style.animationDelay = Math.random() * 2 + 's';
                confetti.style.backgroundColor = ['#c9a84c', '#7c6af7', '#5be87a', '#5bc4e8'][Math.floor(Math.random() * 4)];
                container.appendChild(confetti);
                
                setTimeout(() => confetti.remove(), 3000);
            }
        }

        // Initialize
        initTeacherDashboard();

        // Initialize voice feature on load
        initVoice();

        // Initialize app
        init();