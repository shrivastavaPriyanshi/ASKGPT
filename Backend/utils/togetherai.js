import "dotenv/config";

const getTogetherAIAPIResponse = async (message) => {
    const options = {
        method: "POST",
        headers: {
            "Authorization": `Bearer ${process.env.TOGETHER_API_KEY}`,
            "Content-Type": "application/json"  
        },
        body: JSON.stringify({
            model: "openai/gpt-oss-20b",
            messages: [
                { role: "user", content: message }
            ]   
        })
    };

    try { 
        const response = await fetch("https://api.together.xyz/v1/chat/completions", options);
        const data = await response.json();

        // Check for API errors
        if (!data.choices || data.choices.length === 0 || !data.choices[0].message?.content) {
            console.error("Unexpected API response:", data);
            return "Sorry, I couldn't process your request right now.";
        }

        // Clean up reply (remove narrow no-break spaces & trim)
        let reply = data.choices[0].message.content;
        reply = reply.replace(/\u202F/g, ' ').trim();

        return reply;

    } catch (err) {
        console.error("Error calling TogetherAI:", err);
        return "Sorry, an error occurred while processing your request.";
    }
};

export default getTogetherAIAPIResponse;

// import "dotenv/config";

// const getTogetherAIAPIResponse = async (message) => {
//     const options = {
//         method: "POST",
//         headers: {
//             "Authorization": `Bearer ${process.env.TOGETHER_API_KEY}`,
//             "Content-Type": "application/json"  
//         },
//         body: JSON.stringify({
//             model: "openai/gpt-oss-20b",
//             messages: [
//                 { role: "user", content: message }
//             ]   
//         })
//     };

//     try { 
//         const response = await fetch("https://api.together.xyz/v1/chat/completions", options);
//         const data = await response.json();

//         // Check for API errors
//         if (!data.choices || data.choices.length === 0 || !data.choices[0].message?.content) {
//             console.error("Unexpected API response:", data);
//             return "Sorry, I couldn't process your request right now.";
//         }

//         return data.choices[0].message.content;

//     } catch (err) {
//         console.error("Error calling TogetherAI:", err);
//         return "Sorry, an error occurred while processing your request.";
//     }
// };

// export default getTogetherAIAPIResponse;


// // import "dotenv/config";

// // const getTogetherAIAPIResponse = async (message) => {
// //     const options = {
// //         method: "POST",
// //         headers: {
// //             "Authorization": `Bearer ${process.env.TOGETHER_API_KEY}`,
// //             "Content-Type": "application/json"  
// //     },
// //         body: JSON.stringify({
// //             model: "openai/gpt-oss-20b",
// //             messages:[{
// //                 role: "user",
// //                 content: message
// //             }]   
// //         })
// //     };
// //     try { 
// //         const response = await fetch("https://api.together.xyz/v1/chat/completions",options);
// //         const data = await response.json();
// //         return data.choices[0].message.content;
        

// //    } catch(err) {
// //         console.log(err);
// //    }

// // }

// // export default getTogetherAIAPIResponse;