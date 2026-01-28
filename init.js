const mongoose = require("mongoose")
const Chat = require("./models/chat")


main()
    .then(() => {
        console.log("connection success");
    })
    .catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
        await Chat.deleteMany({});

    // Insert new data
    await Chat.insertMany(allchats);



    // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}

let allchats = [
    {
        from: "ashwin",
        to: "ammu",
        msg: "send me your notes",
        created_at: new Date()
    },
    {
        from:"shehjar",
        to:"ashwin",
        msg:"lets play cricket",
        created_at: new Date()
    },
    {
        from:"raj",
        to:"rohit",
        msg:"lets play tennis",
        created_at: new Date()
    },
    {
        from:"shahid",
        to:"paneer",
        msg:"lets eat",
        created_at: new Date()
    }


]
Chat.insertMany(allchats)

// chat1.save().then((res) => {
//     console.log(res)
// })