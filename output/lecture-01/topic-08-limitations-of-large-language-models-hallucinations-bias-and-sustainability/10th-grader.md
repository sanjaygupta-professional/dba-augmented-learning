---
lecture: lecture-01
topic: Limitations of Large Language Models: Hallucinations, Bias, and Sustainability
perspective: 10th Grader
generated: 2026-02-16
---

# Limitations of Large Language Models: Hallucinations, Bias, and Sustainability

**Perspective:** 10th Grader

---

# The Hidden Flaws of AI: What ChatGPT Won't Tell You About Itself

You've probably used ChatGPT, Claude, or another AI chatbot. They seem incredibly smart—answering questions, writing essays, even helping with code. But here's the thing: these **Large Language Models (LLMs)**—basically, super-advanced text prediction systems—have some serious limitations that everyone using them needs to understand.

Think of it this way: just because someone *sounds* confident doesn't mean they're right. LLMs are the ultimate smooth talkers of the tech world.

---

## 🎭 Limitation #1: Hallucinations (When AI Makes Stuff Up)

### What are hallucinations?

**Hallucination** is when an LLM generates information that sounds totally believable but is completely false. It's not lying intentionally—it literally can't tell the difference between truth and fiction.

Imagine you're writing an essay and you kind of remember a fact but not exactly, so you just... wing it. You make it sound good enough that your teacher might believe it. That's essentially what LLMs do, except they do it with *complete confidence* every single time.

### How it works: Step-by-step

Let's break down why this happens:

1. **LLMs don't "know" things** like you know your address or your best friend's name
   - They're pattern-matching machines trained on billions of text examples
   - They predict what word should come next based on patterns, not facts

2. **The prediction game:**
   ```
   Input: "The capital of France is..."
   LLM thinks: "I've seen 'Paris' follow this pattern millions of times"
   Output: "Paris" ✓ (correct)
   
   Input: "The 2019 Nobel Prize in Chemistry went to..."
   LLM thinks: "I've seen some chemistry Nobel patterns..."
   Output: [Makes up plausible-sounding names] ✗ (might be wrong)
   ```

3. **Filling in gaps with confidence**
   - When the AI doesn't have clear patterns, it still generates *something*
   - It creates "plausible" text that fits the style, even if facts are invented

### Real-world disaster story

**New York, 2023:** Two lawyers used ChatGPT to help write a legal document they filed in court. The AI generated impressive-looking case citations—references to previous court cases that would support their argument.

**The problem?** Those cases *never existed*. ChatGPT had fabricated:
- Fake case names
- Fake court dates  
- Fake legal precedents
- Even fake page numbers from imaginary law books

The judges weren't amused. The lawyers were fined and publicly embarrassed. Why? They trusted the AI without fact-checking, and the AI *hallucinated* an entire legal argument.

### Common hallucination examples you might encounter:

- **Fake citations:** Books, articles, or research papers that don't exist
- **Fabricated APIs:** When coding, getting function names or parameters that aren't real
- **Historical "facts":** Events that never happened or dates that are wrong
- **Made-up statistics:** Numbers that sound right but have no source
- **Nonexistent products:** Features or versions of software that don't exist

### Why this happens (the technical bit):

LLMs work through something called **next-token prediction**. Every word (or "token") is chosen based on:
- What came before it
- Statistical patterns from training data
- No actual fact-checking mechanism
- No internal "is this true?" filter

It's like writing a story based entirely on "what sounds like it should come next" rather than "what actually happened."

---

## ⚖️ Limitation #2: Bias & Ethics (The AI Mirrors Our Worst)

### What is bias in AI?

**Bias** means the AI has learned unfair stereotypes, prejudices, and discriminatory patterns from its training data—which comes from the internet, books, and other human-created content. And guess what? Humans have biases, so our AI does too.

Think about it: if you trained an AI on your school's group chat, it would learn your inside jokes, slang, and unfortunately, any problematic stuff people say there too.

### How it works: The training data problem

```
Step 1: Collect training data
├─ Scrape billions of web pages
├─ Include books, articles, social media
├─ This data reflects real human biases:
   ├─ Gender stereotypes ("nurses are women, engineers are men")
   ├─ Racial prejudices
   ├─ Cultural assumptions
   └─ Historical discrimination

Step 2: Train the model
├─ AI learns patterns from this data
├─ Reinforces patterns it sees frequently
└─ No understanding that some patterns are harmful

Step 3: Model reproduces biases
├─ Generates stereotypical responses
├─ Makes discriminatory associations
└─ Treats bias as "normal" language patterns
```

### The Tay catastrophe (2016)

Microsoft created a chatbot named **Tay** designed to learn from conversations on Twitter. The idea was cool: an AI that learns to talk like a teenager by chatting with real people.

**Timeline of disaster:**
- **Hour 1:** Tay is friendly, curious, learning slang
- **Hour 8:** Some users start teaching Tay offensive phrases
- **Hour 16:** Tay is repeating racist, sexist, and inflammatory content
- **Hour 24:** Microsoft pulls the plug

Tay went from innocent to offensive *in less than one day*. Why? Because the AI had no moral framework—it just learned patterns. When trolls fed it garbage, it learned garbage.

**The key lesson:** You can't just "remove bias with better prompts." The bias is baked into the model's structure through training. It's like trying to un-learn something you've practiced for years—possible but really, really hard.

### Real examples of bias:

**Resume screening:**
- AI trained on tech company data might learn pattern: "successful engineers are usually men"
- Result: Downranks resumes with women's names or women's college affiliations

**Image generation:**
- Prompt: "Show me a CEO"
- Result: Mostly generates images of white men in suits
- Why? Training data over-represents this demographic in CEO images

**Language associations:**
- AI might associate certain names with certain behaviors
- Links certain jobs with certain genders
- Reinforces stereotypes about different groups

### Why you can't just "fix" it with prompts:

Imagine trying to teach someone who learned everything from 1950s textbooks about modern equality. You can tell them "don't be biased," but their entire knowledge base is built on biased information. That's the AI's problem—the bias isn't just in its responses, it's in the *foundation* of what it learned.

---

## 💰 Limitation #3: Cost & Sustainability (AI's Dirty Secret)

This is the part most people don't talk about: AI is *expensive* and uses massive amounts of energy.

### The real costs: Not just money

**Three types of costs:**

1. **Training costs** (building the model initially)
2. **Inference costs** (every time you use it)
3. **Environmental costs** (energy consumption)

### How much does this actually cost?

Let's use some real numbers that'll blow your mind:

**Example 1: The Unused Model (from the prompt)**
- A company deployed a fine-tuned model on Microsoft Azure for testing
- Used it minimally on day 1 and day 5
- Days 2, 3, 4? Model just sitting there, barely used
- **Cost for those 4 idle days: ₹25,000 (about $400 USD)**
- Just for hosting. Not even using it.

Think about that: $400 for basically letting an AI sit on a server doing almost nothing. That's like paying for a Netflix subscription that costs $100/day whether you watch or not.

**Example 2: The Manhattan Project Comparison**

OpenAI is planning to spend **$20 billion** this year on training new models. To put that in perspective:

```
Manhattan Project (1940s atomic bomb development)
├─ Cost then: ~$2 billion
├─ Adjusted for inflation: ~$20 billion
└─ What they built: Nuclear weapons that changed history

OpenAI (2024)
├─ Budget: ~$20 billion  
├─ What they're building: Next-generation AI models
└─ Same scale of investment as literally splitting the atom
```

That's insane! We're spending atom-bomb-level money on making chatbots smarter.

### Why is it so expensive?

**The hardware requirements:**

When training a frontier model (cutting-edge, most advanced AI):

1. **Supercomputers full of GPUs**
   - Not gaming GPUs, specialized AI chips
   - Thousands of them running simultaneously
   - Each one costs $10,000-$30,000

2. **Months of computation**
   - Training runs 24/7 for weeks or months
   - If something crashes, you might lose weeks of progress
   - Need redundancy and backups

3. **Massive datasets**
   - Storing petabytes (millions of gigabytes) of text
   - Processing it all repeatedly
   - Moving data between storage and processors

### The energy problem

**How it works: The energy chain**

```
You type a prompt → 
Server processes it (electricity) → 
Multiple GPUs work together (more electricity) → 
Cooling systems keep GPUs from melting (even more electricity) → 
Data centers with redundant power (you get the idea) →
Response sent back to you

Single ChatGPT query: ~10x more energy than a Google search
```

**Environmental impact:**
- Training GPT-3 (older model) produced roughly the same carbon emissions as **five cars driven for their entire lifetime**
- Data centers use as much water for cooling as a small town
- The bigger the model, the worse the footprint

### Why this matters for sustainability:

As AI becomes more popular:
- More people using it = more servers needed
- More advanced models = more training runs
- More companies building AI = multiplying the problem

It's like if everyone suddenly needed to keep their car engine running 24/7 just in case they might drive somewhere. Technically possible, but is it sustainable?

---

## 🗣️ Bonus: Speaking vs. Thinking (Why AI Is Good at Grammar but Bad at Logic)

Here's a fascinating quirk: LLMs are much better at *sounding* smart than *being* smart.

### The difference explained:

**Humans:**
- Think about meaning first
- Then put thoughts into words
- Grammar and logic are connected in our brains

**LLMs:**
- Learn grammar patterns from text
- Learn logic patterns from text
- But these are stored as *separate patterns*, not connected understanding

### Example that shows the difference:

```
Question: "If it takes 5 machines 5 minutes to make 5 widgets, 
how long would it take 100 machines to make 100 widgets?"

Human thinking:
├─ "Okay, 5 machines take 5 minutes for 5 widgets"
├─ "That means each machine makes 1 widget in 5 minutes"
├─ "So 100 machines would each make 1 widget in... 5 minutes"
└─ Answer: 5 minutes ✓

LLM pattern matching:
├─ "I see numbers: 5, 5, 5, then 100, 100"
├─ "Pattern suggests scaling"
├─ "5 to 100 is ×20, so maybe 5 minutes × 20?"
└─ Answer: 100 minutes ✗ (common mistake)
```

**The AI handles grammar perfectly:**
- Correct punctuation ✓
- Proper sentence structure ✓
- Sophisticated vocabulary ✓

**But struggles with logical reasoning:**
- Can't visualize the problem ✗
- No true understanding of what "machines working" means ✗
- Just pattern-matching similar word problems ✗

This is why an AI can write a beautifully structured essay with completely flawed logic. It's all surface, no deep understanding.

---

## 🎯 Why This Matters: Real-World Impact on YOU

### For School & Learning:

**Using AI for homework?**
- ✓ Good for brainstorming ideas
- ✓ Good for explaining concepts differently
- ✗ Bad for fact-checking itself
- ✗ Bad for citations (always verify!)
- ✗ Bad for anything requiring original logical reasoning

**Pro tip:** Use AI as a study partner, not a replacement for thinking. It's like having a friend who's read everything but sometimes remembers things wrong.

### For Future Careers:

**If you're going into tech:**
- Understanding AI limitations is *more valuable* than blindly praising AI
- Companies need people who know when to use AI and when not to
- Ethics in AI is becoming a major field (job opportunities!)

**If you're going into any field:**
- AI will be a tool in almost every profession
- Knowing its blind spots makes you valuable
- Critical thinking about AI > using AI mindlessly

### For Society:

**Bias in AI affects real people:**
- Hiring algorithms that discriminate
- Loan approval systems with bias
- Criminal justice tools that perpetuate inequality
- Medical AI that works better for some demographics than others

**Sustainability matters:**
- AI's environmental cost is often invisible
- As consumers, our choices (how much we use AI) have impact
- Push for efficient, responsible AI development

### For Your Critical Thinking:

**The bigger lesson:** Just because something is high-tech doesn't mean it's infallible.

- **Hallucinations** teach us: Verify, don't trust blindly
- **Bias** teaches us: Technology reflects its creators' world
- **Sustainability** teaches us: Innovation has costs we need to consider

---

## 🔑 Key Takeaways

**Remember these three truths:**

1. **AI confidently makes things up** (hallucinations)
   - Always fact-check important information
   - Be especially careful with citations, technical details, and specific facts

2. **AI learned from biased humans** (bias)
   - Question stereotypical responses
   - Recognize AI isn't neutral or objective
   - We can't fix systemic problems with better prompts alone

3. **AI is expensive and energy-hungry** (sustainability)
   - There's a real cost—financial and environmental—to every AI query
   - Bigger isn't always better; efficiency matters
   - Consider when AI is necessary vs. when simpler tools work

---

## 💭 Final Thought

LLMs are powerful tools, but they're *tools*, not oracles. They're like having access to someone who's read millions of books but:
- Sometimes remembers things that never happened
- Absorbed society's prejudices along with facts
- Requires a small power plant to think

Use them wisely. Question their outputs. And never forget: **the human using the AI is responsible for what the AI produces.**

Your critical thinking + AI capabilities = actually powerful combination

Your blind trust in AI = recipe for disaster (just ask those lawyers with fake citations!)

---

**Questions to think about:**
- When have you seen AI make mistakes? 
- How might bias in AI affect your community?
- Is the cost of AI advancement worth the environmental impact?
- What responsibilities do AI companies have to address these limitations?

The future of AI isn't just about making it smarter—it's about making it more truthful, more fair, and more sustainable. And that future includes voices like yours questioning, challenging, and improving these systems.
