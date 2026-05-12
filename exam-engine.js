// WASSCE 2023 Exam Engine Logic
const ExamEngine = {
    currentQuestions: [],
    score: 0,
    timer: null,
    timeLeft: 0,

    // Question Bank based on uploaded notes & 2023 trends
    questions: {
        govt: [
            {
                q: "A temporary alliance of several groups who join to form a working majority is called a:",
                options: ["Plurality", "Coalition", "Partisanship", "Consensus"],
                correct: 1,
                explanation: "According to your Chapter 5 notes, a coalition is necessary in multiparty systems to govern effectively."
            },
            {
                q: "Which group seeks to influence political power without seeking to form a government?",
                options: ["Political Parties", "Electoral Commissions", "Pressure Groups", "Bicameral Legislatures"],
                correct: 2,
                explanation: "Your POL 424 notes define the main goal of Pressure Groups as influencing power, not holding office."
            }
        ],
        lit: [
            {
                q: "Which device is used when the literal meaning is the opposite of the intended meaning?",
                options: ["Synecdoche", "Verbal Irony", "Zeugma", "Metonymy"],
                correct: 1,
                explanation: "Your Definitions.pdf defines Verbal Irony as the opposite of what is actually meant."
            },
            {
                q: "In 'The Lion and the Jewel', the recurring conflict between tradition and modernity is an example of a:",
                options: ["Soliloquy", "Motif", "Flashback", "Prologue"],
                correct: 1,
                explanation: "Professor NK's notes describe Motifs as reoccurring ideas used to create themes."
            }
        ],
        econ: [
            {
                q: "If the government sets a price floor at $8 when the equilibrium is $6, what is the result?",
                options: ["Shortage", "Market Equilibrium", "Surplus", "Scarcity"],
                correct: 2,
                explanation: "Module 08 shows that an effective floor above equilibrium results in a surplus of supply."
            }
        ]
    },

    startExam: function(subject) {
        this.currentQuestions = this.questions[subject];
        this.score = 0;
        this.timeLeft = 1800; // 30 Minutes
        
        // Log session start for debugging
        console.log(`%c Exam Started: ${subject.toUpperCase()} `, 'background: #3498db; color: #fff; font-weight: bold;');
        
        // Integration hook: You can replace this with a custom modal call
        // alert("Starting " + subject.toUpperCase() + " Exam. You have 30 minutes!");
        
        this.runTimer();
        this.renderQuestion(0);
    },

    runTimer: function() {
        this.timer = setInterval(() => {
            this.timeLeft--;
            if (this.timeLeft <= 0) this.endExam();
        }, 1000);
    },

    renderQuestion: function(index) {
        const quest = this.currentQuestions[index];
        console.log(`Displaying Question ${index + 1}: ${quest.q}`);
        // This is where your HTML will display the question text
    },

    handleAnswer: function(selectedIndex, correctIndex) {
        if (selectedIndex === correctIndex) {
            this.score += 20;
            return { status: "correct", message: "Excellent! Keep up the momentum." };
        } else {
            return { status: "wrong", message: "Incorrect. Review your notes on this topic." };
        }
    }
};