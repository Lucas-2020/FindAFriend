export async function getCityByCEP(cepReceived: string) {
    const cep = cepReceived.replace(/\D/g, '')
    const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`)

    if (!res.ok) throw new Error('Falha ao consultar CEP')

    const data = await res.json()

    if (data.erro) throw new Error('CEP inválido')

    return {
        city: data.localidade as string,
        state: data.uf as string,
    }
}