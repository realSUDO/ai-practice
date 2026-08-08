import superman from 'openai'

const client = new superman({
	apiKey : process.env.API_KEY , 
	baseURL : process.env.BASE_URL, 
})

const res = await client.responses.create({
	model: 'gpt-4o-mini',
	input : "write me a story about how a mouse cheated with keyboard"
})

console.log(res.output_text)

