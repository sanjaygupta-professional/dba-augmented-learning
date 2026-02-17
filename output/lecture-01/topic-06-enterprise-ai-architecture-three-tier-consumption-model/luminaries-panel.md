---
lecture: lecture-01
topic: Enterprise AI Architecture: Three-Tier Consumption Model
perspective: Luminaries Panel Discussion
generated: 2026-02-16
---

# Enterprise AI Architecture: Three-Tier Consumption Model

**Perspective:** Luminaries Panel Discussion

---

# Enterprise AI Architecture: Three-Tier Consumption Model
## A Panel Discussion

---

**Moderator:** Today we're discussing how enterprises actually consume AI—from employees secretly using ChatGPT, to API integrations, to hosting models on their own servers. Let me start by outlining the three tiers we're seeing in practice...

*[Moderator explains the three-tier model]*

**Feynman:** Wait, wait, wait. Let me make sure I understand this "Tier 1" situation. You're telling me that the most common way people use these supposedly revolutionary AI systems is... by accident? By sneaking around? This is like having a powerful new laboratory instrument and everyone's using it in the hallway because nobody told them how to properly check it out?

**Sam Altman:** *laughs* That's... actually not a bad analogy. Yes, shadow IT has been our biggest unexpected challenge. We built ChatGPT thinking enterprises would immediately move to structured deployments. Instead, millions of knowledge workers just signed up personally and started uploading whatever they needed help with.

**Minsky:** Of course they did! This tells us something important that everyone seems to be missing. These systems aren't actually being used as "AI" in any interesting sense—they're being used as *convenient text manipulators*. A better secretary. The fact that nobody thinks twice about the architecture tells you they're not engaging with intelligence at all, just utility.

**Dario Amodei:** Marvin, I'd push back on that. The reason people use them so casually is precisely *because* they're intelligent enough to be useful without requiring expertise. That's actually a milestone. But you're right that the casual usage model creates serious problems—data leakage being the obvious one.

**Einstein:** Let me propose a thought experiment. Imagine I am an employee with a sensitive document. In Tier 1, I upload it to your servers—my data travels to you. In Tier 2, my company pays you, but still, my data travels to you through this API, yes? Only in Tier 3 does the data remain at home. So really, we have one architecture—sending data away—and one architecture—keeping data home. The "API" is just... how should I say... a fancier cash register for the same journey?

**Geoffrey Hinton:** That's a bit reductive, Albert, but you're pointing at something real. From a technical standpoint, Tier 2 and Tier 1 are indeed the same model architecture living in the same data centers. The difference is governance, not computation. Tier 3 is genuinely different—you're running the weights locally. But here's what worries me: in Tier 1 and 2, we have some ability to monitor for misuse, to update safety measures. In Tier 3, once those weights leave our hands...

**Demis Hassabis:** That's the fundamental tension, isn't it? The EU example the moderator mentioned is instructive. They started with Tier 3, presumably for GDPR and data sovereignty concerns, but became their own bottleneck. The velocity of improvement in these models is so rapid that being stuck with a static Tier 3 deployment means falling behind every few months.

**Feynman:** I want to go back to this "shadow IT" thing because it bothers me. You're telling me that these companies spend millions of dollars on security—firewalls, encryption, access controls—and then their employees just... upload everything to your website? And you're treating this as a *technical* problem? This is a people problem! Why don't people understand what they're doing?

**Sam Altman:** You're absolutely right that it's partly a people problem. But I'd argue the technology moved faster than organizational policy could adapt. Five years ago, there was nothing like ChatGPT that an employee could just... use. The security models weren't designed for AI services that are this capable and this accessible.

**Minsky:** *interrupting* There you go with "this capable" again. Let's be precise. What's novel here isn't intelligence—it's interface design plus sufficient statistical pattern matching. What we're really discussing is a new kind of *information leak*: continuous, ambient, distributed across thousands of employees. The old model was "don't email the competitor." The new model is "don't casually chat with an incredibly convenient oracle that happens to be logging everything."

**Dario Amodei:** Marvin, whether you call it intelligence or pattern matching, the capability is real and the risk is real. At Anthropic, we've thought a lot about this. The honest answer is that Tier 2 with strong contractual guarantees and technical controls is probably the right balance for most enterprises. You get model updates, safety improvements, and you can negotiate data handling terms. But it requires trust.

**Einstein:** Ah, trust! Now we come to it. This is not really about technology at all, is it? It is about trust. In Tier 1, there is no trust, only convenience. In Tier 2, you are asking companies to trust you with their data. In Tier 3, they trust only themselves. The question is not which tier is "best"—it is how much trust you deserve.

**Geoffrey Hinton:** And that's where I lose sleep, frankly. I've spent decades trying to make these systems work, and now they work perhaps too well. The companies providing Tier 1 and Tier 2 services—and I've consulted for some of them—they have good intentions. But intentions aren't guarantees. A government could compel access. A breach could occur. An employee could abuse access. The question isn't whether any individual company is trustworthy today. It's whether the *architecture* can be trusted long-term.

**Demis Hassabis:** Geoff, you're describing a fundamental trade-off we see in neuroscience too—centralized versus distributed processing. The brain doesn't keep all information in one place; it distributes and encrypts through the architecture itself. Maybe that's the model. Not Tier 2 *or* Tier 3, but hybrid architectures where sensitive processing happens locally and general capabilities come from the cloud.

**Feynman:** Now we're getting somewhere! So you'd have the model do the sensitive stuff on the local computer where the data lives, but for general questions—"how do I write this email"—it uses the cloud. That makes sense! But then I have another question: if companies are running these models locally in Tier 3, and they're so expensive to run, doesn't that mean only big companies can do it? Isn't this creating a kind of... what do you call it... AI inequality?

**Sam Altman:** That's a real concern. The infrastructure costs for Tier 3 are substantial—GPUs, engineering talent, ongoing maintenance. We're seeing a bifurcation: large enterprises can afford Tier 3 for crown jewels, Tier 2 for everything else. Smaller companies are mostly Tier 2. Individuals are Tier 1. But I'm optimistic that model sizes will come down as efficiency improves. We're already seeing surprisingly capable small models.

**Minsky:** *skeptically* Everyone's optimistic until they're not. Here's what I find interesting: you've built systems so complex that even the companies deploying them don't really understand what's happening inside. It's all probabilities and high-dimensional spaces. So when you say "Tier 3 keeps your data safe," what you mean is "your data doesn't leave your building." But the model itself was trained on... what? The entire internet? Who knows what's embedded in those weights?

**Dario Amodei:** That's a critical point, Marvin. Even in Tier 3, you're using our weights—our trained model—which is itself a kind of crystallized knowledge from our training data. If our training data included leaked code from your competitor, that information is, in some diffuse sense, in the model you're running. It's not exactly memorized, but it's influenced the representations. This is why we care so much about training data provenance and why I think we'll eventually need something like "certified clean" training sets for sensitive domains.

**Einstein:** This reminds me of something from physics. You cannot completely isolate a system—there are always fields, influences, entanglements with the rest of the universe. You are discovering this with your models. Even if the data does not leave the building, the model came from outside, and it carries... let us say... the imprint of its origins.

**Geoffrey Hinton:** Exactly. And here's another wrinkle: fine-tuning. Many Tier 3 deployments involve taking a base model and fine-tuning it on company-specific data. That process itself can create vulnerabilities. We've seen that models can "memorize" training data in ways we don't fully control. So your sensitive data might end up encoded in the weights in ways that could potentially be extracted.

**Demis Hassabis:** Although, to be fair, we're getting better at this. Differential privacy, unlearning techniques, better fine-tuning methods that minimize memorization. The example from earlier—the company moving from Tier 3 back to Tier 2—suggests that for many use cases, contractual and organizational controls might actually be more reliable than trying to build fortress architectures.

**Feynman:** Okay, so let me see if I can summarize, because I'm getting confused with all this back and forth. Are you telling me that:

One: Most people use these things wrong and leak data by accident.

Two: The "proper" way for companies to use them is to pay for API access, which is the same as the wrong way except with a contract.

Three: The "really secure" way is to run it yourself, but that's expensive, becomes outdated, and might not even be secure because the model itself came from outside.

Is that about right?

**Sam Altman:** *chuckles* When you put it that way, it sounds pretty bleak. But yes, that's roughly the current state. I'd add that we're in early innings here. The contractual frameworks for Tier 2 are getting much better—data retention policies, processing locations, audit rights. And Tier 3 is becoming more accessible as models shrink and specialized hardware improves.

**Minsky:** What Sam isn't saying is that this entire "three-tier" framing is temporary. It's a snapshot of this particular moment in technology. In five years, we might have local models that are good enough for most tasks, making Tier 1 and 2 unnecessary. Or we might have homomorphic encryption that lets you process data in the cloud without revealing it, collapsing the distinction. Or we might have something entirely different. Trying to architect enterprise AI around these three tiers is like... like trying to design organizational principles around mainframes, minicomputers, and PCs. The categories themselves will shift.

**Dario Amodei:** Marvin, I think that's both right and wrong. Yes, the technical implementations will evolve. But the fundamental trade-off—between convenience and control, between centralized capability and distributed security—that's more enduring. It's like Einstein said: it's about trust, which is a human and organizational problem, not just a technical one.

**Einstein:** May I ask a question that perhaps seems naive? All of this discussion assumes that companies *must* use these AI systems. But why? What is the compelling reason? I understand that they are useful—many things are useful. But the way you talk, it is as if companies have no choice, they must adopt this technology even with all these security problems, even with all this complexity. Why such urgency?

**Geoffrey Hinton:** That's not naive at all, Albert—it's the question we should be asking. The honest answer is competitive pressure. If your competitor is using AI to write code faster, analyze data more effectively, serve customers better, then you must also, or you fall behind. It's an arms race dynamic.

**Demis Hassabis:** But there's more to it than just competition. These systems are genuinely transformative for productivity. The studies are showing 20-40% productivity gains for certain knowledge work tasks. That's not marginal—that's revolutionary. Companies that don't adopt will not just fall behind competitors; they'll lose talent to companies that augment their workers better.

**Feynman:** So we're back to my original observation! Everyone's sneaking around using Tier 1 because they know it works, they know it helps them, and they're not going to wait for their IT department to approve something. The shadow IT isn't a bug—it's a feature. It's showing you what people actually need.

**Sam Altman:** That's... actually a really important insight, and it's shaped our strategy. The reason we keep ChatGPT free for basic use, even as we push enterprise offerings, is because that bottom-up adoption creates the demand that makes IT departments move. We're not waiting for top-down enterprise sales cycles. We're making it so useful that companies have to figure out how to incorporate it.

**Minsky:** *dryly* How wonderfully convenient for your business model. You've created a system people want to use, made it just risky enough that companies have to pay you for the "safe" version, but not so risky that they ban it entirely. It's like selling both the disease and the cure.

**Dario Amodei:** *uncomfortably* That's... a sharp way to put it, Marvin. But I don't think it's quite fair. The risk isn't artificial—it's real. Data leakage, security breaches, compliance violations—these are genuine problems. What we're trying to do is provide a spectrum of options that match different risk profiles and use cases.

**Einstein:** Perhaps we are thinking about this wrong. You describe three tiers as if they are three solutions to one problem. But perhaps they are three different problems altogether. The employee who uses ChatGPT secretly—they are solving the problem "I need help now." The company that uses APIs—they are solving the problem "we need organized capability." The company that hosts privately—they are solving "we cannot trust outside." These are different problems! Perhaps we should not expect one architecture to serve all three.

**Geoffrey Hinton:** That's an elegant way to frame it, Albert. And it suggests that the companies doing it right are the ones recognizing they have multiple problems requiring multiple solutions. The hybrid approach—Tier 2 for general productivity, Tier 3 for truly sensitive data, and tolerating some Tier 1 shadow IT while educating employees about boundaries.

**Demis Hassabis:** That maps to what we're seeing work in practice. The most sophisticated enterprises aren't picking one tier—they're implementing policies for each. "Use free ChatGPT for general questions, but nothing proprietary. Use our Tier 2 API integration for customer-facing applications. Use our Tier 3 deployment for processing personal data or financial information."

**Feynman:** But that requires employees to understand the difference! And we started this whole conversation with the observation that they don't. How do you explain to someone "this data is okay to upload, but that data isn't"? Where's the line?

**Sam Altman:** That's the billion-dollar question—literally. We're investing heavily in tools that can help classify data, that can warn users when they're about to do something risky, that can automatically route queries to the appropriate tier. But you're right that user education is the hard part. Technology is the easy part compared to changing behavior.

**Minsky:** *laughing* Did Sam Altman just say technology is the easy part? Write that down, that's going in the history books. But he's right. What we're really discussing is a massive change in how organizations handle information flow. For decades, the model was "information lives in databases and documents, access is controlled by permissions." Now it's "information flows through conversations with AI systems that are simultaneously tools, agents, and potential security risks." That's a paradigm shift, and we don't have the organizational frameworks yet.

**Dario Amodei:** Which is why I think the most important work happening isn't in the models themselves—it's in the infrastructure around them. Audit logs, access controls, data filtering, automated compliance checking. Making Tier 2 robust enough that it's actually the right answer for most enterprises, rather than just a compromise between Tier 1 and Tier 3.

**Einstein:** I wonder if you are not simply recreating the old problems in new forms. Before, a secretary might accidentally mail confidential documents to the wrong person. Before that, a clerk might leave papers on a train. Now, an employee uploads a PDF to ChatGPT. The technology changes, but human fallibility does not. Perhaps these "tiers" are less about architecture and more about accepting different levels of this eternal risk?

**Geoffrey Hinton:** There's profound truth in that, Albert. But the scale is different. One employee leaving papers on a train exposes that one document. One employee using an AI system carelessly might expose patterns across thousands of interactions. And if the AI system itself is compromised—well, then you've lost everything at once. The centralization creates new categories of risk.

**Demis Hassabis:** Which brings us full circle to why Tier 3 exists at all. For certain domains—healthcare, defense, critical infrastructure—the risk of centralized systems is just unacceptable, regardless of convenience or cost. Better to have a slightly outdated, locally-run model than to have your patients' medical records or your nation's secrets potentially accessible to a cloud provider.

**Feynman:** Alright, I'm going to ask the question I always ask: how do you know? How do you actually verify that Tier 3 is more secure? You say the data "doesn't leave the building," but how do you check? The model came from outside. The engineers who set it up had to talk to outside experts. The hardware was manufactured somewhere. The software has updates. It seems to me that "air-gapped" is mostly a story we tell ourselves to feel better.

**Sam Altman:** That's... uncomfortably accurate,
