const { callAgent } = require('./groqClient');
const prompts = require('./prompts');

async function runPipeline(userRequest) {
  const plan = await callAgent(prompts.planner, userRequest);
  const draftCode = await callAgent(prompts.coder, `Request: ${userRequest}\nPlan: ${plan}`);
  const reviewedCode = await callAgent(prompts.reviewer, draftCode);
  const explanation = await callAgent(prompts.explainer, reviewedCode);

  return { plan, finalCode: reviewedCode, explanation };
}

module.exports = { runPipeline };