function goToshopping() {
    window.location.href = "shopping.html";
}
function goTotodo() {
    window.location.href = "todolist.html";
}
function goTofunact() {
    window.location.href = "funactivities.html";
}
function goTowrite() {
    window.location.href = "write.html";
}
function goToread() {
    window.location.href = "read.html";
}
const motivationalPhrases = [
  // Encouragement / Confidence
  "You are stronger than you think.",
  "Every small step counts.",
  "Believe in yourself today.",
  "You are doing better than you realize.",
  "Keep going—you’ve got this!",

  // Positivity / Mindset
  "Focus on what you can control.",
  "A positive mind brings positive results.",
  "Every day is a new beginning.",
  "Turn challenges into opportunities.",
  "Celebrate small victories.",

  // Self-Care / Calm
  "Take a deep breath and start again.",
  "Rest is part of progress.",
  "It’s okay to take a moment for yourself.",
  "Nourish your body and mind today.",
  "Self-care is not selfish; it’s essential.",

  // Motivation / Action
  "One step forward is better than none.",
  "Start where you are, use what you have.",
  "Consistency beats intensity.",
  "Your effort today shapes tomorrow.",
  "Do something today that your future self will thank you for.",

  // Gratitude / Reflection
  "Focus on what went well today.",
  "Appreciate the little things.",
  "Gratitude turns what we have into enough.",
  "Reflect on progress, not perfection.",
  "Every day is an opportunity to grow.",

  // Short & Punchy (For Cards / Notifications)
  "Shine bright today.",
  "You matter.",
  "Keep moving forward.",
  "Small steps, big impact.",
  "Stay strong, stay kind.",
  "You are enough.",
  "Make today count.",
  "Embrace the journey."
];
let randomIndex=Math.floor(Math.random()*motivationalPhrases.length)+1
let randomPhrase=motivationalPhrases[randomIndex]
motivational_text=document.getElementById('Motivation')
motivational_text.innerHTML=`Motivational Phrase:     ${randomPhrase}`