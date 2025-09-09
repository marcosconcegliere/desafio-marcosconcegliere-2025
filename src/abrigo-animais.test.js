import { AbrigoAnimais } from "./abrigo-animais";

describe('Abrigo de Animais', () => {

  test('Deve rejeitar animal inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('CAIXA,RATO', 'RATO,BOLA', 'Lulu');
    expect(resultado.erro).toBe('Animal inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo');
      expect(resultado.lista[0]).toBe('Fofo - abrigo');
      expect(resultado.lista[1]).toBe('Rex - pessoa 1');
      expect(resultado.lista.length).toBe(2);
      expect(resultado.erro).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal intercalando brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA,LASER',
      'BOLA,NOVELO,RATO,LASER', 'Mimi,Fofo,Rex,Bola');

      expect(resultado.lista[0]).toBe('Bola - abrigo');
      expect(resultado.lista[1]).toBe('Fofo - pessoa 2');
      expect(resultado.lista[2]).toBe('Mimi - abrigo');
      expect(resultado.lista[3]).toBe('Rex - abrigo');
      expect(resultado.lista.length).toBe(4);
      expect(resultado.erro).toBeFalsy();
  });

  //ADICIONADOS
  test('Deve retornar brinquedo inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('DISCO,RATO', 'RATO,BOLA', 'Rex, Mimi');
    expect(resultado.erro).toBe('Brinquedo inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve verificar se há brinquedo duplicado', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('CAIXA,RATO', 'BOLA,BOLA', 'Rex, Mimi');
    expect(resultado.erro).toBe('Brinquedo inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve verificar se há animal duplicado', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('CAIXA,RATO', 'BOLA,LASER', 'Rex, Rex');
    expect(resultado.erro).toBe('Animal inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve testar a função ignoraOrdem com Loco indo para pessoa 1', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('RATO,BOLA,SKATE', 'BOLA,LASER', 'Rex,Loco');
    expect(resultado.lista).toContain('Loco - pessoa 1');
  });

  test('Deve testar a função ignoraOrdem com Loco indo para pessoa 2', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('RATO,BOLA', 'BOLA,RATO,LASER,SKATE', 'Mimi, Rex, Loco');
    expect(resultado.lista).toContain('Loco - pessoa 2');
  });

  test('Deve testar a regra do gato (não divide seus brinquedos)', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('RATO,BOLA,LASER', 'BOLA,SKATE', 'Mimi, Rex');
    expect(resultado.lista).toContain('Rex - abrigo');
    expect(resultado.lista).toContain('Mimi - pessoa 1');
  });

  test('Deve registrar corretamente quem adotou cada animal', () => {
  const resultado = new AbrigoAnimais().encontraPessoas('RATO,BOLA,LASER','RATO,BOLA','Mimi, Rex');
  expect(resultado.lista).toContain('Mimi - pessoa 1'); 
  expect(resultado.lista).toContain('Rex - pessoa 2');    
});

});
