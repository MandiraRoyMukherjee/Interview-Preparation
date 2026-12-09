function isValid(s) {
    let stack = []

    for (let i = 0; i < s.length; i++) {
        let char = s[i]

        if (char === '(' || char === '[' || char === '{') {
            stack.push(char)
        }

        else {
            let preval = stack.pop()
            if (preval === '(' && char !== ')') return false
            if (preval === '{' && char !== '}') return false
            if (preval === '[' && char !== ']') return false
            if (preval === undefined) return false
        }
    }
    return stack.length === 0
}

console.log(isValid("[{()}]"));