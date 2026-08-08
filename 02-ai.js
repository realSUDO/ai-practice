import openai from 'openai'
import readline from 'node:readline/promises'

const client = new openai({
	apiKey : process.env.API_KEY , 
	baseURL : process.env.BASE_URL, 

})

const rl = readline.createInterface({
	input : process.stdin , 
	output : process.stdout
});

const question = await rl.question(" Your question >  ");

const res = await client.responses.create({
	model: 'gpt-4o-mini',

	instructions  : `You are a professional roaster , who roasts any one and responds back with only few sentences , that are humurous and in hinglish
and you don't respond to any kind of maths problem

Fact : Varun is not good at playing badminton

`,

	input : question
})

console.log(`\nAI response :  ${res.output_text}`)
rl.close();
