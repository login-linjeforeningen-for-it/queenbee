const patterns: [RegExp, string][] = [
    [/\beyJ[\w-]+\.[\w-]+(\.[\w-]*)?/g, '[hidden]'],
    [/\b(Bearer|Basic)\s+[^\s"',]+/gi, '$1 [hidden]'],
    [/([\w-]*(?:token|code|password|secret|api[_-]?key|session|cookie|state)["']?\s*[=:]\s*["']?)[^\s&"',;]+/gi, '$1[hidden]'],
    [/[\w.+-]+@[\w-]+\.[\w.-]+/g, '[email]']
]

export default function hideSecrets(text: string) {
    return patterns.reduce((result, [pattern, replacement]) => result.replace(pattern, replacement), text)
}
