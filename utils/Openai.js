import "dotenv/config";

const getOpenAIAPIresponse = async(message) =>{

    const options = {
        method: "Post",
        headers: {
            "Content-Type": "application/json" ,
            "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
        },
        body: JSON.stringify({
            model: "gpt-4o-mini",
            messages: [{
                role: "user",
                content: "Hello!"
            }]
        })
    };

    try {
       const response = await fetch("https://api.openai.com/v1/chat/completions" , options);
       const data = await response.json();
      // reply console.log(data.choices[0].message.content);
       return(data.choices[0].message.content);
    } catch(err){
        console.log(err);

    }

}

export default getOpenAIAPIresponse;