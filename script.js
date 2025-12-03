
document.getElementById("quickExit").addEventListener("click", () => {
  window.location.replace("https://www.google.com/search?q=previsão+do+tempo")
})


const signalTypes = ["hand", "eye", "phone"]

signalTypes.forEach((signalType) => {
  const indicators = document.querySelectorAll(`[data-signal="${signalType}"]`)

  if (indicators.length === 0) return

  const card = indicators[0].closest(".signal-card")
  if (!card) return

  const steps = card.querySelectorAll(".signal-step")
  const allIndicators = card.querySelectorAll(".indicator")
  let currentStep = 1
  const totalSteps = steps.length

  function showStep(stepNumber) {
    
    steps.forEach((step) => {
      step.classList.remove("active")
    })
    allIndicators.forEach((indicator) => {
      indicator.classList.remove("active")
    })

    
    const currentStepElement = card.querySelector(`.signal-step[data-step="${stepNumber}"]`)
    const currentIndicator = card.querySelector(`.indicator[data-step="${stepNumber}"]`)

    if (currentStepElement) {
      currentStepElement.classList.add("active")
    }
    if (currentIndicator) {
      currentIndicator.classList.add("active")
    }

    currentStep = stepNumber
  }

  
  allIndicators.forEach((indicator) => {
    indicator.addEventListener("click", function () {
      const stepNumber = Number.parseInt(this.getAttribute("data-step"))
      showStep(stepNumber)
    })
  })

  
  showStep(1)
})


document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})


console.log("[v0] Site carregado com sucesso!")
console.log("[v0] Sinais interativos inicializados para:", signalTypes)
