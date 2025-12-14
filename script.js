const splitNumberIntoDigitInput = document.querySelector(
  '.split-num-into-digit'
)
const splitNumberIntoDigitOutput = document.querySelector(
  '.split-num-into-digit-output'
)
const removeDecimalDigitInput = document.querySelector('.remove-decimal-digit')
const removeDecimalDigitOutput = document.querySelector(
  '.remove-decimal-digit-output'
)
const wholeFractionalInput = document.querySelector('.whole-fractional')
const wholeFractionalOutput = document.querySelector('.whole-fractional-output')
const countWholeFractionalInput = document.querySelector(
  '.count-whole-fractional'
)
const countWholeFractionalOutput = document.querySelector(
  '.count-whole-fractional-output'
)
const palindromeNumberInput = document.querySelector('.palindrome-number')
const palindromeNumberOutput = document.querySelector(
  '.palindrome-number-output'
)
const armstrongNumberInput = document.querySelector('.armstrong-number')
const armstrongNumberOutput = document.querySelector('.armstrong-number-output')
const sumDigitsInput = document.querySelector('.sum-digit')
const sumDigitsOutput = document.querySelector('.sum-digit-output')
const averageDigitsInput = document.querySelector('.average-digit')
const averageDigitsOutput = document.querySelector('.average-digit-output')
const largestSmallestDigitsInput = document.querySelector(
  '.largest-smallest-digit'
)
const largestSmallestDigitsOutput = document.querySelector(
  '.largest-smallest-digit-output'
)
const strongNumberInput = document.querySelector('.strong-number')
const strongNumberOutput = document.querySelector('.strong-number-output')
const automorphicNumberInput = document.querySelector('.automorphic-number')
const automorphicNumberOutput = document.querySelector(
  '.automorphic-number-output'
)
const frequencyDigitInput = document.querySelector('.frequency-of-digit')
const frequencyDigitOutput = document.querySelector(
  '.frequency-of-digit-output'
)
const harshadNumberInput = document.querySelector('.harshad-number')
const harshadNumberOutput = document.querySelector('.harshad-number-output')
const wholeNumberInput = document.querySelector('.whole-number')
const fractionalNumberInput = document.querySelector('.fractional-number')
const wholeFractionalNumberOutput = document.querySelector(
  '.whole-fractional-number-output'
)

function splitNumDigit(input) {
  let num = parseInt(input)
  let digit = []
  while (num > 0) {
    let d = num % 10
    digit.unshift(d)
    num = Math.floor(num / 10)
  }
  splitNumberIntoDigitOutput.innerText = digit
}

splitNumberIntoDigitInput.addEventListener('input', (e) => {
  splitNumDigit(e.target.value)
})

function removeDecimal(input) {
  let num = parseFloat(input) || 0
  let num2 = 1
  while ((num * num2) % 1 !== 0) {
    num2 *= 10
  }
  removeDecimalDigitOutput.innerText = num2 * num
}

removeDecimalDigitInput.addEventListener('input', (e) => {
  removeDecimal(e.target.value)
})

function wholeFractional(input) {
  let num = parseFloat(input) || ''
  let wholeNum = Math.floor(num)
  let fractionalNum = num - wholeNum
  wholeFractionalOutput.innerHTML = `whole :${wholeNum} <br> Fractional :${
    Math.round(fractionalNum * 1e10) / 1e10
  }`
}

wholeFractionalInput.addEventListener('input', (e) => {
  wholeFractional(e.target.value)
})

function countWholeFractional(input) {
  let num = parseFloat(input) || ''
  let wholeNum = Math.floor(num)
  let fractionalNum = Math.round((num - wholeNum) * 1e10) / 1e10
  let text = ''
  if (wholeNum > 0) {
    text += `Whole Count ${wholeNum.toString().length} <br>`
  }
  if (fractionalNum > 0 && fractionalNum < 1 && num !== 1) {
    text += `Fractional Count ${fractionalNum.toString().length - 2}`
  }
  countWholeFractionalOutput.innerHTML = text
}

countWholeFractionalInput.addEventListener('input', (e) => {
  countWholeFractional(e.target.value)
})

function palindromeNumber(input) {
  let num = ''
  for (let i = 0; i <= input.length - 1; i++) {
    num += input[i]
  }
  for (let i = input.length - 2; i >= 0; i--) {
    num += input[i]
  }
  palindromeNumberOutput.innerHTML = num
}

palindromeNumberInput.addEventListener('input', (e) => {
  palindromeNumber(e.target.value)
})

function armstrongNumber(input) {
  let num = 0
  for (let i = 0; i < input.length; i++) {
    num += input[i] ** input.length
  }
  if (num == input) {
    armstrongNumberOutput.innerHTML = `Armstrong Number :${num}`
  } else {
    armstrongNumberOutput.innerHTML = 'Not Armstrong  Number '
  }
}

armstrongNumberInput.addEventListener('input', (e) => {
  armstrongNumber(e.target.value)
})

function sumDigits(input) {
  let num = 0
  for (let i = 0; i < input.length; i++) {
    num += parseFloat(input[i])
  }
  sumDigitsOutput.innerHTML = num
}

sumDigitsInput.addEventListener('input', (e) => {
  sumDigits(e.target.value)
})

function averageDigits(input) {
  let num = 0
  for (let i = 0; i < input.length; i++) {
    num += Number(input[i])
  }

  averageDigitsOutput.innerHTML = num / input.length || 0
}

averageDigitsInput.addEventListener('input', (e) => {
  averageDigits(e.target.value)
})

function largestSmallestDigits(input) {
  if (input.length === 0) {
    largestSmallestDigitsOutput.innerHTML = ''
    return
  }
  let largest = 0
  let smallest = 9
  for (let i = 0; i <= input.length; i++) {
    let digit = parseFloat(input[i])
    if (digit > largest) {
      largest = digit
    }
    if (digit < smallest) {
      smallest = digit
    }
  }
  largestSmallestDigitsOutput.innerHTML = `Largest :${largest}  <br> Smallest :${smallest}`
}

largestSmallestDigitsInput.addEventListener('input', (e) => {
  largestSmallestDigits(e.target.value)
})

function strongNumber(input) {
  if (input === '') {
    strongNumberOutput.innerHTML = ''
    return
  }
  let num = 0
  for (let i = 0; i <= input.length; i++) {
    let digit = Number(input[i])
    if (!digit) {
      break
    }
    let num2 = 1
    for (let j = 1; j <= digit; j++) {
      num2 *= j
    }
    num += num2
  }
  if (num === Number(input) && num !== 0) {
    strongNumberOutput.innerHTML = `Strong Number :${num}`
  } else {
    strongNumberOutput.innerHTML = `Not Strong Number`
  }
}

strongNumberInput.addEventListener('input', (e) => {
  strongNumber(e.target.value)
})

function automorphicNumber(input) {
  let num = parseInt(input)
  if (!num) {
    automorphicNumberOutput.innerText = 0
    return
  }
  let digit = num * num
  if (digit > 100 && digit === (digit % 100) ** 2) {
    automorphicNumberOutput.innerText = `Automorphic :${digit % 100}`
  } else if (digit < 100 && digit === (digit % 10) ** 2) {
    automorphicNumberOutput.innerText = `Automorphic :${digit % 10}`
  } else {
    automorphicNumberOutput.innerText = `Not Automorphic :${num}`
  }
}

automorphicNumberInput.addEventListener('input', (e) => {
  automorphicNumber(e.target.value)
})

function frequencyDigit(input) {
  let frequencyObj = {}
  let num = ''
  for (let digit of input) {
    frequencyObj[digit] = (frequencyObj[digit] || 0) + 1
  }
  for (let letter in frequencyObj) {
    num += `${letter} :${frequencyObj[letter]} <br> `
  }

  frequencyDigitOutput.innerHTML = num
}

frequencyDigitInput.addEventListener('input', (e) => {
  frequencyDigit(e.target.value)
})

function harshadNumber(input) {
  let num = parseInt(input) || 0
  let num2 = 0
  for (let i = 0; i <= input.length - 1; i++) {
    num2 += Number(input[i])
  }
  if (num % num2 === 0) {
    harshadNumberOutput.innerText = `${num} is Harshad Number`
  } else {
    harshadNumberOutput.innerText = `${num} is Not Harshad Number`
  }
}

harshadNumberInput.addEventListener('input', (e) => {
  harshadNumber(e.target.value)
})

function wholeFractionalNumber(whole, fractional) {
  if (!whole && !fractional) return
  let num = whole ? whole.split('') : []
  let num2 = fractional ? fractional.split('') : []
  let whole1 = 0 
  let fractional1 = 0
  for (let i = 0; i < num.length; i++) {
    let pow = num.length - i - 1
    whole1 += num[i] * Math.pow(10, pow)
  }
  for (let i = 0; i < num2.length; i++) {
    fractional1 += num2[i] * Math.pow(10, -(i + 1))
  }
  wholeFractionalNumberOutput.innerHTML = `Number : ${(whole1 ? whole1:'') + (fractional1 ? Number(fractional1.toFixed(10)):'')  }`
}

wholeNumberInput.addEventListener('input', () => {
  wholeFractionalNumber(wholeNumberInput.value, fractionalNumberInput.value)
})

fractionalNumberInput.addEventListener('input', () => {
  wholeFractionalNumber(wholeNumberInput.value, fractionalNumberInput.value)
})
