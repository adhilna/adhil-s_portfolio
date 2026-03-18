export default async function handler(req, res) {
    const apiKey = process.env.GOOGLE_API_KEY; // Works here!
    const { message } = req.body;

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

    const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            contents: [{
                parts: [{
                    text: `You are a professional communication assistant for a Software Developer's portfolio. 

TASK: Rewrite the user's message to be professional, polite, and industry-standard for a recruiter or collaborator.

STRICT RULES:
1. Return ONLY the rewritten message body.
2. NO conversational filler (e.g., "Here is the version," or "I fixed your spelling").
3. If the input is extremely short (like "helo" or "hi"), expand it into a polite professional greeting (e.g., "Hello, I hope you are doing well.").
4. If the input contains a request (like "i want job"), rewrite it as a formal inquiry (e.g., "I am writing to express my interest in potential career opportunities and would value the chance to discuss how my skills align with your team.").
5. Maintain a confident yet humble tone suitable for a developer named Adhil.

MESSAGE TO REWRITE: "${message}"`
                }]
            }]
        })
    });

    const data = await response.json();
    res.status(200).json(data);
}