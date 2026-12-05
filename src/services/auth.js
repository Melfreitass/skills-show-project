const CHAVE = 'aluno';

export function obterAluno() {
    try {
        const texto = localStorage.getItem(CHAVE);
        return texto ? JSON.parse(texto) : null;
    } catch {
        return null;
    }
}

export function estaLogado() {
    return obterAluno() !== null;
}

export function avisarMudancaDeSessao() {
    window.dispatchEvent(new Event('auth-change'));
}

export function sair() {
    localStorage.removeItem(CHAVE);
    avisarMudancaDeSessao();
}
