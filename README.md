CodeMentor AI
I built this because I wanted to understand how "multi-agent" AI systems actually work under the hood, instead of just calling an API once and showing the response. Most tutorial projects do the second thing. This does the first.
What it actually does
You type in a coding request — something like "write a function that checks if a string is a palindrome" — and instead of getting one response from one AI call, your request goes through four separate stages, each handled by a different agent with its own job:

Planner reads your request and breaks it down into steps, without writing any code
Coder takes that plan and actually writes the code
Reviewer looks at the code critically and checks for bugs or issues
If the Reviewer finds something wrong, a Debugger agent fixes it. If the code is already clean, this step gets skipped entirely
Explainer writes a short, plain-English summary of what the final code does

Each of these is a separate call to an LLM with a different system prompt, and the output of one becomes the input for the next. That's the core idea — it's not one big prompt pretending to be smart, it's several small, focused prompts chained together, with an actual decision point in the middle (whether or not to run the Debugger).
Why I built it this way
I wanted something I could actually explain in an interview without hand-waving. A lot of AI projects end up being "I called an API and put the text on a page," which doesn't really show much. Breaking the task into agents with narrow responsibilities forced me to think about orchestration — how do you pass state between steps, how do you decide when a step is even necessary, how do you show the user what's happening instead of just a loading spinner.
Tech stack

Frontend: React (Vite) + Tailwind CSS
Backend: Node.js + Express
AI: Groq API, running Llama 3.3 70B

I originally built this with a different provider, but ran into free-tier quota issues that had nothing to do with my code, so I switched to Groq. It's fast and the free tier is actually usable for a project like this
