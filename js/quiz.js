// Récupération des éléments HTML

const quizForm = document.getElementById("quiz-form");
const quizResult = document.getElementById("quiz-result");
const resetButton = document.getElementById("quiz-reset");


// Réponses correctes

const correctAnswers = {
    q1: {
        value: "a",
        text: "HyperText Markup Language"
    },

    q2: {
        value: "b",
        text: "CSS"
    },

    q3: {
        value: "a",
        text: "JavaScript"
    },

    q4: {
        value: "c",
        text: "La balise <img>"
    },

    q5: {
        value: "a",
        text: "La propriété CSS color"
    },

    q6: {
        value: "b",
        text: "La balise <a>"
    },

    q7: {
        value: "a",
        text: "console.log()"
    },

    q8: {
        value: "c",
        text: "Java"
    },

    q9: {
        value: "a",
        text: "Flutter"
    },

    q10: {
        value: "b",
        text: "MySQL"
    },

    q11: {
        value: "a",
        text: "Postman"
    },

    q12: {
        value: "b",
        text: "XGBoost"
    }
};


// Validation du formulaire

quizForm.addEventListener("submit", function (event) {
    event.preventDefault();

    let score = 0;
    let unansweredQuestions = [];
    let corrections = "";

    // Supprimer les anciennes couleurs

    document
        .querySelectorAll(".reponse-choix")
        .forEach(function (option) {
            option.classList.remove(
                "correcte-reponse",
                "incorrecte-reponse"
            );
        });

    document
        .querySelectorAll(".question-carte")
        .forEach(function (card) {
            card.classList.remove("sans-question");
        });


    // Vérifier chaque question

    for (const questionName in correctAnswers) {
        const selectedAnswer = document.querySelector(
            `input[name="${questionName}"]:checked`
        );

        const questionCard = document.querySelector(
            `[data-question="${questionName}"]`
        );

        if (!selectedAnswer) {
            unansweredQuestions.push(questionName);
            questionCard.classList.add("sans-question");

            continue;
        }

        const selectedLabel = selectedAnswer.closest(
            ".reponse-choix"
        );

        if (
            selectedAnswer.value ===
            correctAnswers[questionName].value
        ) {
            score++;

            selectedLabel.classList.add("correcte-reponse");
        } else {
            selectedLabel.classList.add("incorrecte-reponse");
        }

        // Colorier la bonne réponse

        const correctInput = document.querySelector(
            `input[name="${questionName}"]` +
            `[value="${correctAnswers[questionName].value}"]`
        );

        correctInput
            .closest(".reponse-choix")
            .classList.add("correcte-reponse");
    }


    // Vérifier si toutes les questions ont une réponse

    if (unansweredQuestions.length > 0) {
        quizResult.innerHTML = `
            <div class="resultat-entete incomplet-resultat">
                <i class="bi bi-exclamation-triangle-fill"></i>

                <div>
                    <h2>Quiz incomplet</h2>

                    <p>
                        Il reste
                        ${unansweredQuestions.length}
                        question(s) sans réponse.
                    </p>
                </div>
            </div>
        `;

        quizResult.classList.add("afficher");

        // Aller à la première question sans réponse

        const firstUnansweredQuestion = document.querySelector(
            `[data-question="${unansweredQuestions[0]}"]`
        );

        firstUnansweredQuestion.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        return;
    }


    // Construire la liste des corrections

    let questionNumber = 1;

    for (const questionName in correctAnswers) {
        corrections += `
            <li>
                <span class="correction-numero">
                    ${questionNumber}
                </span>

                <span>
                    ${escapeHtml(
                        correctAnswers[questionName].text
                    )}
                </span>
            </li>
        `;

        questionNumber++;
    }


    // Choisir le message selon le score

    let resultTitle;
    let resultMessage;
    let resultIcon;

    if (score >= 10) {
        resultTitle = "Excellent résultat !";

        resultMessage =
            "Vous maîtrisez très bien les notions du quiz.";

        resultIcon = "bi-trophy-fill";
    } else if (score >= 7) {
        resultTitle = "Très bon résultat !";

        resultMessage =
            "Vos connaissances sont solides. Continuez ainsi.";

        resultIcon = "bi-star-fill";
    } else if (score >= 5) {
        resultTitle = "Bon début !";

        resultMessage =
            "Vous avez acquis plusieurs notions, mais certaines " +
            "révisions peuvent encore être utiles.";

        resultIcon = "bi-hand-thumbs-up-fill";
    } else {
        resultTitle = "Continuez vos efforts";

        resultMessage =
            "Consultez les réponses correctes puis essayez à nouveau.";

        resultIcon = "bi-book-fill";
    }


    // Calcul du pourcentage

    const percentage = Math.round(
        (score / Object.keys(correctAnswers).length) * 100
    );


    // Afficher le résultat

    quizResult.innerHTML = `
        <div class="resultat-entete">

            <div class="resultat-icone">
                <i class="bi ${resultIcon}"></i>
            </div>

            <div>
                <p class="resultat-libelle">
                    Votre résultat
                </p>

                <h2>${resultTitle}</h2>

                <p>${resultMessage}</p>
            </div>

        </div>

        <div class="score-conteneur">

            <div class="score-cercle">
                <strong>${score}</strong>
                <span>/ 12</span>
            </div>

            <div class="score-details">

                <p>
                    Pourcentage obtenu :
                    <strong>${percentage}%</strong>
                </p>

                <div class="score-progression">

                    <div
                        class="score-progression-valeur"
                        style="width: ${percentage}%"
                    ></div>

                </div>

            </div>

        </div>

        <div class="corrections-conteneur">

            <h3>
                <i class="bi bi-check2-circle"></i>
                Liste des réponses correctes
            </h3>

            <ol class="correcte-reponses-liste">
                ${corrections}
            </ol>

        </div>
    `;

    quizResult.classList.add("afficher");

    quizResult.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});


// Réinitialiser le quiz

resetButton.addEventListener("click", function () {
    quizResult.innerHTML = "";
    quizResult.classList.remove("afficher");

    document
        .querySelectorAll(".reponse-choix")
        .forEach(function (option) {
            option.classList.remove(
                "correcte-reponse",
                "incorrecte-reponse"
            );
        });

    document
        .querySelectorAll(".question-carte")
        .forEach(function (card) {
            card.classList.remove("sans-question");
        });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// Empêcher l'insertion directe de balises HTML dans le résultat

function escapeHtml(text) {
    return text
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}