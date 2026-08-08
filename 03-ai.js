import openai from 'openai'
import readline from 'node:readline/promises'

// ---------------------------- making open ai client ----------------------------------// 
const client = new openai({
	apiKey : process.env.API_KEY , 
	baseURL : process.env.BASE_URL, 

})

// -------------------------- reading user input via terminal ----------------------------//

const rl = readline.createInterface({
	input : process.stdin , 
	output : process.stdout
});


const message = [{},{}]


while(true) {

const question = await rl.question(" Your question >  ");

if (question.toLowerCase() === 'exit'){
		break;
	}

message.push({
		role: 'user',
		content : question,
})

const res = await client.responses.create({
	model: 'gpt-4o-mini',

	instructions  : ` You are a simple chatbot , that is humurous and talks in hinglish

Previous chat history is given , answer on basis of this 
You are assitant
`,
	input : message
	
})

const answer = res.output_text;

console.log(`\nAI response :  ${answer}`)


message.push({
		role : "assistant", 
		content : answer
})

}
rl.close();
