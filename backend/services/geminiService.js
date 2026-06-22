const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY
);

const generateItinerary = async (
  destination,
  days,
  budgetType,
  interests
) => {

  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash"
  });

  const prompt = `
Create a ${days}-day travel itinerary.

Destination: ${destination}
Budget: ${budgetType}
Interests: ${interests.join(",")}

Return day-wise itinerary.
`;

  const result = await model.generateContent(
    prompt
  );

  return result.response.text();
};

module.exports = {
  generateItinerary
};