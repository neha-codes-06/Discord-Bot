const User=require("./models/user")
const connectToMongodB=require("./config/db")
require("dotenv").config();
connectToMongodB()
const {Client,GatewayIntentBits}=require("discord.js")


const client=new Client({
    intents:[
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
    ]

});
const userMemory={}
console.log(userMemory)

client.on("ready",()=>{
    console.log(`Bot is online as ${client.user.tag}`);
})

client.on("messageCreate",async(message)=>{
    if(message.author.bot)return;
    const msg=message.content.toLowerCase();
    

    if(msg==="hi"||msg==="hello"){
        message.reply("Hello i am your bot🤖")

    }
    else if(msg==="how are you"){
        message.reply("I am fine")
    }
    else if(msg==="what is your name"){
        message.reply("My name is chat bot,and what is your name?")
    }
    else if(msg==="good morning"){
        message.reply("Good morning")
    }
    else if(msg==="what are you doing"){
        message.reply("Nothing")

    }
    else if(msg==="bye"||msg==="goodbye"){
        message.reply("Bye......")
    }
    
    else if(msg==="help"){
        message.reply(`
            Commands:hi
            how are you
            bye
            help
            `)
    }
    else if(msg==="time"){
       const time=new Date().toLocaleTimeString();
       message.reply(`Current time is ${time}`)
    }

    else if(msg==="date"){
       const date=new Date().toLocaleDateString();
       message.reply(`Current date is ${date}`)
    }
    else if(msg==="joke"){
        message.reply("why do programmers prefer dark mode? Because light attracts bugs😉")
    }
    else if(msg==="ping"){
        message.reply("pong")
    }
    else if(msg==="rock"||msg==="paper"||msg==="scissors"){
        const choices=["rock","paper","scissors"]
        const botchoice=choices[Math.floor(Math.random()*choices.length)]
                if(msg===botchoice){
                    message.reply(`I chose ${botchoice}. It's a draw🤝`)
                }
                else if((msg==="rock"&& botchoice==="scissors") || (msg==="scissors"&& botchoice==="paper")||(msg==="paper"&& msg==="rock")){
                    message.reply(`I chose ${botchoice}. You win!😀😀`)
                }
                else{
                    message.reply(`I chose ${botchoice}. I win😎😎`)

                }

    }
    else if(msg.startsWith("my name is")){
        const name=message.content.slice(11);

        await User.findOneAndUpdate(
        {userId:message.author.id},
        {name:name},
        {upsert:true}
        );

            
        
    

        message.reply(`Nice to meet you ${name}`)



    }

    else if(msg=="what is my name"){
       
        // const name=userMemory[name]
        const user=await User.findOne({
            userId:message.author.id
            
        })
    
        if(user){
            message.reply(`Your name is ${user.name}`)
        }
        else{
            message.reply("I don't know your name yet")
        }

    }
                        
}); 
client.login(process.env.DISCORD_TOKEN)