class AbrigoAnimais {

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const animais = {
      Rex: { animal: 'cão', brinquedos: ['RATO', 'BOLA'] },
      Mimi: { animal: 'gato', brinquedos: ['BOLA', 'LASER'] },
      Fofo: { animal: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
      Zero: { animal: 'gato', brinquedos: ['RATO', 'BOLA'] },
      Bola: { animal: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
      Bebe: { animal: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
      Loco: { animal: 'jabuti', brinquedos: ['SKATE', 'RATO'] }
    };
    const brinquedosPermitidos = ['RATO', 'BOLA', 'CAIXA', 'NOVELO', 'LASER', 'SKATE'];

    //ENTRADA DE DADOS
    const p1 = brinquedosPessoa1.toUpperCase().split(",").map(b => b.trim());;                 //tudo maiusculo e dividido de acordo com as vÍrgulas
    const p2 = brinquedosPessoa2.toUpperCase().split(",").map(b => b.trim());;                 //remove espaços .trim
    const ordem = ordemAnimais.split(',').map(b => b.trim());;

    //PREVENÇÃO DE ERRO
    //1-BRINQUEDOS
    if (new Set(p1).size !== p1.length || new Set(p2).size !== p2.length) {  //verifica se a quantidade de elementos do new Set() é a mesma do original
      return { erro: 'Brinquedo inválido' };
    }

    const todosBrinquedos = [...p1, ...p2];    //junta tudo - spread
    for (let b of todosBrinquedos) {
      if (!brinquedosPermitidos.includes(b)) {  //verifica se há um brinquedo não permitido
        return { erro: 'Brinquedo inválido' };
      }
    }

    //2-ANIMAIS
    for (let i = 0; i < ordem.length; i++) {         //ordem.length = qtd de elementos da const ordem
      const nome = ordem[i]
      if (!animais.hasOwnProperty(nome)) {       //verifica se nome pertence ao objeto animais
        return { erro: 'Animal inválido' };
      }
      if (ordem.indexOf(nome) !== i) {          //indexof registra o indice da primeira aparição
        return { erro: 'Animal inválido' };
      }
    }

    //FUNÇÕES DE ORDEM
    function segueOrdem(brinquedosFavoritos, brinquedosPessoa) {
      let i = 0;
      for (let b of brinquedosPessoa) {
        if (b === brinquedosFavoritos[i])
          i++;
        if (i === brinquedosFavoritos.length)
          return true;
      }
      return i === brinquedosFavoritos.length;
    }

    function ignoraOrdem(brinquedosFavoritos, brinquedosPessoa) {  //para loco
      return brinquedosFavoritos.every(b => brinquedosPessoa.includes(b));
    }

    //RESTANTE DO CÓDIGO
    const adotados = { 1: 0, 2: 0 };  //pessoa 1 e pessoa 2
    const resultado = [];
    const gatosP1 = new Set(); // Só para gatos
    const gatosP2 = new Set();

    for (const nome of ordem) {
      const { animal, brinquedos: favoritos } = animais[nome];   ///ALTEREI A PROPRIEDADE PARA FAVORITOS

      //loco ou não
      let estadoAtual = 'abrigo';
      let p1ok, p2ok;                 //booleanos 
      if (nome === 'Loco') {
        p1ok = ignoraOrdem(favoritos, p1);
        p2ok = ignoraOrdem(favoritos, p2);
      }
      else {
        p1ok = segueOrdem(favoritos, p1);
        p2ok = segueOrdem(favoritos, p2);
      }

      if ([...favoritos].some(b => gatosP1.has(b))) 
        p1ok = false;
      if ([...favoritos].some(b => gatosP2.has(b))) 
        p2ok = false;

      //gato 
      if (animal === 'gato') {                                                           //gato não divide brinquedo
        if (p1ok && !p2ok && adotados[1] < 3)
          estadoAtual = 'pessoa 1';
        else if (!p1ok && p2ok && adotados[2] < 3)
          estadoAtual = 'pessoa 2';
      }
      else if (nome === 'Loco') {
        if (p1ok && adotados[1] > 0 && adotados[1] < 3) estadoAtual = 'pessoa 1';      //precisa de pelo menos 1
        else if (p2ok && adotados[2] > 0 && adotados[2] < 3) estadoAtual = 'pessoa 2';
      }
      else {
        if (p1ok && !p2ok && adotados[1] < 3)
          estadoAtual = 'pessoa 1';
        else if (!p1ok && p2ok && adotados[2] < 3)
          estadoAtual = 'pessoa 2';
      }

      if (estadoAtual === 'pessoa 1') {
        adotados[1]++;
        if (animal === 'gato') for (let b of favoritos) gatosP1.add(b);
      }
      else if (estadoAtual === 'pessoa 2') {
        adotados[2]++;
        if (animal === 'gato') for (let b of favoritos) gatosP2.add(b);
      }
      resultado.push(`${nome} - ${estadoAtual}`)
    }

    //SAÍDA
    return { lista: resultado.sort() };
  }
}

export { AbrigoAnimais as AbrigoAnimais };
