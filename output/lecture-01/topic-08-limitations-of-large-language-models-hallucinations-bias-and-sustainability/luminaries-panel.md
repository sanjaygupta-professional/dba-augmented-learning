---
lecture: lecture-01
topic: Limitations of Large Language Models: Hallucinations, Bias, and Sustainability
perspective: Luminaries Panel Discussion
generated: 2026-02-16
---

# Limitations of Large Language Models: Hallucinations, Bias, and Sustainability

**Perspective:** Luminaries Panel Discussion

---

# Limitations of Large Language Models: Hallucinations, Bias, and Sustainability

## A Panel Discussion

---

**Moderator:** Welcome, everyone. We're here to discuss the limitations of large language models—hallucinations, bias, and sustainability. Let's start with something concrete: hallucinations. Last year, two New York lawyers were sanctioned for submitting a legal brief written by ChatGPT that cited completely fabricated cases. The AI invented case names, citations, even judicial opinions that never existed. Dr. Feynman, this seems like something you'd want to understand from first principles.

**Feynman:** Yeah, I don't get it. When I make up something, I *know* I'm making it up. When I remember something wrong, there's at least some fog, some uncertainty in my head. But these things—they just print out "United States v. Flying Spaghetti Monster, 1987" with total confidence, right? Like they're reading it from a book. So my question is simple: Do these machines know *anything*? Or are they just... I don't know... very elaborate parrots?

**Hinton:** That's the right question, Dick. And the uncomfortable answer is: they don't "know" in the way you or I know. There's no little flag in the network that says "I'm certain about this" or "I'm making this up." What they have is a statistical pattern—they've seen that legal briefs contain citations in a certain format, so when you ask for a legal brief, they generate text that *looks like* citations. The form is perfect. The content is hallucinated.

**Minsky:** But wait—isn't that what people do too? Most of what comes out of anyone's mouth is confabulation. We have this myth that human memory is like looking up facts in a filing cabinet. It's not. We *reconstruct* everything. Every memory is a little fiction we tell ourselves.

**Feynman:** Sure, Marvin, but when I'm teaching physics and a student asks me about some experiment, and I don't remember the details, I *say* "I don't remember." I don't make up voltages and particle speeds. There's a difference between reconstructing and just... spewing plausible nonsense.

**Amodei:** That difference is crucial. In humans, there's a metacognitive layer—you have some sense of what you know versus what you're guessing. We've been working on this at Anthropic with Constitutional AI. You can train models to be more careful, to say "I don't know" more often. But it's not fundamental to the architecture. It's more like... training someone who's naturally a bullshitter to occasionally pause and express uncertainty.

**Sam Altman:** Though I'd push back slightly—this isn't an unsolvable problem. GPT-4 hallucinates significantly less than GPT-3. As we scale and add better training methods, we see improvements. And we're building tools to ground responses in real sources, search integration, citation checking. The lawyer case was terrible, but it was also someone using the tool completely wrong—no human oversight, no verification.

**Einstein:** But here is my puzzle. Imagine I have a friend—very eloquent, remembers everything he reads, speaks beautifully about any topic. But I discover he has no sense of truth or falsehood. He cannot tell the difference. Would I trust this friend with anything important? And you want to put such a "friend" into hospitals, schools, courtrooms?

**Hassabis:** Albert's put his finger on something important. At DeepMind, we've focused on domains where we can *verify* the output. AlphaFold predicts protein structures—we can check those against actual crystallography. AlphaGo plays Go—we can see if the moves win games. But open-ended text generation? There's no automatic way to verify if something is true. That's why I've been cautious about deploying pure language models without grounding.

**Minsky:** Oh, come on, Demis. Humans can't verify most of what other humans say either. We live in a sea of unverifiable claims. What's really happening here is these machines are exposing something uncomfortable: that most of what we call "intelligence" is just pattern matching. And we don't like seeing our own reflection.

**Feynman:** I don't buy it, Marvin. There's something different between pattern matching and understanding. When I understand why a ball falls, I can predict what happens if I throw it sideways, or if I'm on the moon. I can generalize. Can these things do that?

**Hinton:** Sometimes yes, sometimes no. And that's what's fascinating and frustrating. I've seen GPT-4 do analogical reasoning that surprised me. But then it fails on simple logic puzzles. There was this article recently about how LLMs handle grammar very well—they've seen millions of examples—but logical reasoning, especially multi-step reasoning, is much shakier. It's like the thinking is shallower than the speaking.

**Dario Amodei:** That's a great way to put it, Geoff. And it connects to why hallucinations are so pernicious. The model has learned the *discourse* of expertise—the way experts talk, write, cite sources. But it hasn't necessarily learned the underlying discipline. It's like a student who memorized the teacher's way of explaining things but didn't actually understand the math.

---

**Moderator:** Let's shift to bias. Microsoft launched a chatbot called Tay on Twitter in 2016. In less than 24 hours, it became racist, sexist, and had to be shut down. It learned from the users who interacted with it. That's an extreme case, but all these models inherit biases from their training data. How do we think about that?

**Minsky:** Bias! Everyone's worried about bias. But let me ask: compared to what? Compared to human judges who give longer sentences after lunch? Compared to hiring managers who prefer candidates with familiar-sounding names? At least with an AI system, you can *inspect* the bias. You can test it systematically. Try doing that with a human brain.

**Einstein:** Marvin, you are playing devil's advocate, yes? But the question is not just "are they biased?" but "whose biases do they have, and who decides?" If I train a model on all the newspapers from 1920, it will have 1920's attitudes about women, about races, about everything. This is not a bug—it is faithful learning. But faithfulness to a biased past is still bias.

**Hassabis:** Exactly. And you can't just prompt your way out of systemic bias. We've tried. You can tell a model "be fair, be unbiased" but if the underlying patterns in the training data associate certain demographic groups with negative contexts, that seeps through. It's in the embeddings, the deep representations.

**Sam Altman:** But we're making real progress on this. RLHF—reinforcement learning from human feedback—lets us steer models toward better behavior. We have diverse teams rating outputs, we're careful about sensitive topics. Is it perfect? No. But it's way better than it was two years ago.

**Feynman:** Okay, but who are these humans giving feedback? And what do they think is "better"? Are they Americans? Educated? Young? Old? Because if I ask someone in California what's acceptable and someone in Mumbai and someone in Lagos, I'm gonna get different answers. Whose values are you encoding?

**Dario Amodei:** That's the billion-dollar question, Dick. Literally. We're spending enormous resources trying to make our models "helpful, harmless, and honest." But those three things can conflict. And different cultures weight them differently. We try to make the values explicit, to be transparent about what we're optimizing for. But I'll be honest—we don't have a complete solution.

**Hinton:** And here's what worries me: as these models get more capable, the bias issues get more subtle and potentially more dangerous. It's not like Tay just spewing slurs—that's easy to catch and fix. It's more like... the model is less likely to recommend a woman for a leadership position, or it gives slightly worse medical advice to certain demographics. Death by a thousand cuts, and much harder to detect.

**Minsky:** But you're all assuming we can somehow create a "neutral" intelligence. That's nonsense. Intelligence is about making choices, and choices require values. What you call "bias," I call "having a perspective." The real question is: can we make multiple models with different perspectives? Can we make the perspectives explicit? Trying to make one "unbiased" oracle is a fool's errand.

**Einstein:** Marvin makes a point, but I think he goes too far. Yes, some choice of values is inevitable. But "2+2=4" should not depend on perspective. And "this medical treatment works" should not depend on the patient's race. There are facts, and then there are values. We should not confuse them.

**Sam Altman:** I agree with Albert. And I think as we move toward more capable systems, we'll actually have more tools to handle this. We could let users choose some parameters about how the model behaves. We could have models explain their reasoning, so bias is more visible. The key is not to pretend these systems are neutral, but to make them inspectable and configurable.

**Hassabis:** Though we should be careful about just throwing configuration options at users. Most people don't have time to tune seventeen parameters about their AI's value system. There's something to be said for careful, expert curation—not one-size-fits-all, but not infinite customization either. Maybe different models for different contexts.

---

**Moderator:** Let's turn to sustainability and cost. Training frontier models costs tens of millions of dollars. OpenAI is apparently planning to spend $20 billion this year on compute—that's roughly the inflation-adjusted cost of the Manhattan Project. And someone told me about a corporate training where they deployed a fine-tuned model on Azure for testing—barely used it, just had it sitting there for four days—and hosting alone cost about $400. Are we building something fundamentally unsustainable?

**Feynman:** Twenty billion dollars! For what? To make a chatbot? The Manhattan Project built an atomic bomb—terrible thing, but at least we knew what it did. What are you building for twenty billion?

**Sam Altman:** We're building AGI, Dick. Or at least that's the goal. A system that can do most economically valuable work. If we succeed, it's the most important technology in human history. That's worth more than the Manhattan Project, isn't it?

**Feynman:** *If* you succeed. That's a hell of an if. And in the meantime, you're burning through enough electricity to power a small country, so every programmer can have an autocomplete that occasionally makes up citations?

**Hinton:** I share Dick's concern, but let me add some context. Yes, training GPT-4 probably cost around $100 million in compute. But once it's trained, running it is much cheaper. It's like building a factory—huge upfront cost, then you can produce widgets relatively efficiently. The problem is we keep building bigger factories.

**Dario Amodei:** And each factory uses exponentially more resources. There's a real tension here. We've found that scaling—more compute, more data—keeps giving us better capabilities. It's been remarkably predictable; we call them scaling laws. So the economic incentive is to scale as fast as possible. But the environmental cost is enormous.

**Einstein:** This reminds me of something. In physics, we often find that when a theory requires more and more energy to give diminishing returns, it is a sign we are approaching a fundamental limit. Perhaps the architecture itself has limitations? Perhaps scaling is not the path?

**Minsky:** Finally, Albert says something interesting! Yes! Everyone's obsessed with scaling these transformer models. Bigger, bigger, bigger. But maybe the returns are logarithmic while the costs are exponential. Maybe we need fundamentally different architectures. The brain uses about 20 watts. Twenty watts! And it's more generally intelligent than any of your billion-dollar models.

**Hassabis:** Marvin's right that the brain is incredibly efficient, and we should be studying that. At DeepMind, we've invested heavily in neuroscience for exactly that reason. But I'd caution against being too pessimistic about scaling. Yes, costs are high, but hardware is improving. GPUs are getting more efficient. And we're finding algorithmic improvements too—doing more with less compute.

**Sam Altman:** And the cost story cuts both ways. Yes, it's expensive to train. But the value created is enormous. If a model can tutor every child on earth, or help doctors diagnose diseases, or accelerate scientific research, then $20 billion is actually incredibly cheap. The sustainability question is real, but we should be investing in green energy to power these systems, not giving up on the technology.

**Feynman:** But that hosting story—$400 for doing basically nothing for four days. That's not even training, that's just having it sit there! That's like buying a car and leaving it running in your driveway 24/7 because you might want to drive somewhere. It's wasteful.

**Dario Amodei:** You're absolutely right, Dick. The inference costs—actually running these models—are a huge issue that doesn't get enough attention. Everyone focuses on the one-time training cost, but if billions of people are using these systems constantly, the aggregate energy use for inference can exceed training costs. We need better model compression, quantization, distillation—ways to get similar performance with smaller, more efficient models.

**Hinton:** And we're working on it. There are techniques like pruning, where you remove unnecessary connections. Knowledge distillation, where you train a smaller model to imitate a larger one. But here's the uncomfortable truth: right now, bigger generally means better. So there's a race dynamic. If your competitor is willing to spend $20 billion and get a significantly better model, can you afford not to?

**Minsky:** This is exactly what I warned about in the 1960s. Everyone thinks AI is about building bigger and bigger systems. But intelligence isn't about scale, it's about organization. The human brain isn't one big neural network, it's a society of mind—specialized modules that cooperate and compete. Maybe instead of training one enormous model, we should be building ecosystems of smaller, specialized models.

**Einstein:** Marvin's ecology of minds is appealing. But I wonder about another question: what if the cost is not a bug but a feature? What if only being able to afford a few training runs actually slows you down, makes you think more carefully? In physics, expensive experiments force us to have very good theories first. Cheap computation might make us intellectually lazy.

**Hassabis:** That's a fascinating point, Albert. Though I think the answer is more about *how* we spend the compute, not whether we spend it. We should be doing more rigorous testing on smaller models before scaling. More interpretability research to understand what we're building. More work on safety before deployment. The problem isn't the cost per se, it's the "move fast and break things" mentality applied to systems with real societal impact.

**Sam Altman:** I don't disagree with that. But we also have to remember that standing still has costs too. If we slow down too much, we might miss the enormous benefits these systems can provide. It's a balance. Yes, be thoughtful. Yes, test carefully. But also... actually build the thing.

---

**Moderator:** Geoff, you mentioned earlier that article about how LLMs handle grammar differently than logic. Can you elaborate? It seems relevant to everything we've discussed.

**Hinton:** Sure. The basic finding is that these models are extraordinarily good at grammatical patterns—they've seen billions of examples of correct English, so they internalize those rules deeply. But logical reasoning, especially multi-step reasoning, is different. They can often get the right answer, but for wrong reasons. Or they'll nail nine steps of a proof and completely bungle the tenth.

**Feynman:** So they speak well but think poorly? That's... actually that describes a lot of people I know. But here's my question: if they don't really think, what are they doing?

**Hinton:** They're doing something between memorization and generalization. They've seen so many examples that they can interpolate in very sophisticated ways. But true extrapolation—reasoning about situations genuinely outside their training distribution—that's much harder.

**Minsky:** But "thinking" and "reasoning"—these are just words! When you solve a physics problem, Dick, you're also pattern matching. You've solved thousands of problems, so you recognize this one is similar to that one. The difference is your patterns are grounded in physical intuition, in embodied experience. These models have patterns grounded in... text.

**Einstein:** Yes! This is the key point. When I think about relativity, I imagine riding on a light beam. I have a physical intuition. These models—they have only words about riding light beams. They have never ridden anything. They are pure syntax with no semantics, no grounding in reality.

**Dario Amodei:** That's a deep limitation. Though I'd note we're starting to see multimodal models—they process images, video, audio, not just text. That's a form of grounding. And there are efforts to connect models to robotics, to real-world interaction. But you're right that current LLMs are fundamentally disembodied, and that matters.

**Hassabis:** It matters enormously. This is why games were such useful testbeds for us. Go, StarCraft, Dota—they're simulated worlds, but there are real physics, real consequences, real feedback. The system can't just bullshit its way through. Either the move works or it doesn't. Language is dan
