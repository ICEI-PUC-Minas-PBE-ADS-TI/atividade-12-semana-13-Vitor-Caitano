# Trabalho Prático - Semana 13

Nesta etapa, você irá evoluir o projeto do semestre, montando um ambiente de desenvolvimento mais completo, típico de projetos profissionais. Nesse processo, vamos utilizar um **servidor backend simulado** com o JSON Server, que fornece uma APIs RESTful a partir de um arquivo JSON.

Para este projeto, além de migrarmos do JSON para o JSON Server, vamos permitir o cadastro e a alteração dos dados da entidade principal (CRUD).

## Informações Gerais

- Nome: Vítor Caitano de Morais
- Matrícula: 926182
- Proposta de projeto escolhida: Informações sobre discos colecionáveis
- Breve descrição sobre seu projeto: O site, baseado em outros sistemas reais, agrupa alguns álbuns de música e informações sobre eles, focando em informações relevantes para quem busca esses discos para sua coleção de vinis.

**Prints do trabalho**

<< DADOS DO DB.JSON (ENTIDADE PRINCIPAL E SECUNDÁRIA) >>
A lista "albuns" lista todos os discos a serem exibidos na tela, enquanto "generos" guarda todos os gêneros musicais dos álbuns na lista.

```json
{
  "albuns": [
    {
      "id": 1,
      "nome": "Ten",
      "descricaoCurta": "Ten é o álbum de estreia da banda de rock estadunidense Pearl Jam. Lançado em 1991, o álbum se insere no contexto das bandas de Seattle e do subgênero Grunge, misturando elementos do Hard Rock clássico e do Metal de sua época",
      "descricaoCompleta": "Ten foi lançado em 1991 e é o álbum de estreia do Pearl Jam, uma das principais bandas do movimento Grunge, subgênero do Rock surgido na cidade de Seattle EUA, oriundo da mistura de elementos do Hard Rock clássico, do Punk Rock e do Metal. O álbum captura o nascimento da banda, com os guitarristas Stone Gossard e Mike McCready se juntando ao baxista Jeff Ament depois de saírem de outras bandas locais, e encontrando Eddie Vedder como vocalista ideal para a banda, e o bateirista de curta passagem na banda Dave Kruser.<br><br>O vinil é um item clássico porém não raro, muito popular e um ícone do rock noventista, a capa e as faixas são altamente reconhecíveis entre os fãs do gênero, e o papel de disco de estreia o agrega valor para coleções.",
      "capa": "assets/images/ten-capa.jpg",
      "genero": "Rock",
      "artista": "Pearl Jam",
      "preco": 120.11,
      "tags": ["Grunge", "Anos 90", "Estreia", "Clássico"],
      "tiragemAntiga": false
    }
  ],
  "generos": [
    {
      "id": 1,
      "nome": "Rock"
    }
  ]
}
```

<< COLOQUE A IMAGEM DA HOME AQUI >>
![print pagina inicial](<public/assets/images/pagina inicial.png>)

<< COLOQUE A IMAGEM DA TELA DE DETALHES AQUI >>
![print pagina detalhes](<public/assets/images/pagina de detalhes.png>)



## **Orientações Gerais**

Nesse projeto você vai encontrar a seguinte estrutura base:

* **Pasta db**
  Essa pasta contém um único arquivo: `db.json`. Esse arquivo serve de banco de dados simulado e nele você deve colocar as estruturas de dados que o seu projeto manipula.
  * **OBS**: Já incluímos a estrutura de usuários como exemplo e para que você possa utilizar no seu projeto. Se precisar, faça os ajustes necessários para seu projeto.
* **Pasta public**
  Nessa pasta você deve colocar todos os arquivos do seu site (front end). Aqui vão os arquivos HTML, CSS, JavaScript, imagens, vídeos e tudo o mais que precisar para a interface do usuário.
* **Arquivo README.md**
  Nesse arquivo é onde são colocadas as informações de quem está desenvolvendo o projeto e os registros solicitados no enunciado da tarefa.
* **Arquivo .gitignore**
  Configuração do que deve ser ignorado pelo git evitando que seja enviado para o servidor no GitHub.
* **Arquivo package.json**
  Considerado o manifesto do projeto ou arquivo de configuração. Nele são incluídas as informações básicas sobre o projeto (descrição, versão, palavras-chave, licença, copyright), a lista de pacotes dos quais o projeto depende tanto para desenvolvimento quanto execução, uma lista de  scripts do projeto, entre outras opções.
  * **OBS**: Esse arquivo é criado assim que o projeto é iniciado por meio do comando `npm init`.
  * **OBS2**: Esse arquivo já traz a informação de necessidade do JSONServer.
* **Pasta node_modules**
  Local onde ficam os pacotes dos quais o projeto depende. Evite enviar essa pasta para o repositório remoto. Essa pasta é reconstruída toda vez que se executa o comando `npm install`.

**Ambiente de desenvolvimento (IMPORTANTE)**

> A partir de agora, **NÃO utilizamos mais o LiveServer/FiveServer** durante o processo de desenvolvimento. O próprio JSONServer faz o papel de servidor.

Para iniciar o JSONServer e acessar os arquivos do seu site, siga os seguintes passos:

1. Abra a pasta do projeto dentro da sua IDE (por exemplo, Visual Studio Code)
2. Abra uma janela de terminal e certifique-se que a pasta do terminal é a pasta do projeto
3. Execute o comando `npm install`
   Isso vai reconstruir a pasta node_modules e instalar todos os pacotes necessários para o nosso ambiente de desenvolvimento (Ex: JSONServer).
4. Execute o comando `npm start`
   Isso vai executar o JSONServer e permitir que você consiga acessar o seu site no navegador.
5. Para testar o projeto:
   1. **Site Front End**: abra um navegador e acesse o seu site pela seguinte URL: 
      [http://localhost:3000]()
   2. **Site Back End**: abra o navegador e acesse as informações da estrutura de usuários por meio da API REST do JSONServer a partir da seguinte URL: 
      [http://localhost:3000/usuarios](http://localhost:3000/usuarios)

Ao criar suas estruturas de dados no arquivo db.json, você poderá obter estes dados através do endereço: http://localhost:3000/SUA_ESTRUTURA, tal qual como foi feito com a estrutura de usuários. **IMPORTANTE**: Ao editar o arquivo db.json, é necessário parar e reiniciar o JSONServer.

**IMPORTANTE:** Assim como informado anteriormente, capriche nesta etapa, pois você vai precisar dessa parte para as próximas semanas. 

**IMPORTANTE:** Você deve trabalhar:

* na pasta **`public`,** para os arquivos de front end, mantendo os arquivos **`index.html`**, **`detalhes.html`**, **`styles.css`** e **`app.js`** com estes nomes, e
* na pasta **`db`**, com o arquivo `db.json`.

Deixe todos os demais arquivos e pastas desse repositório inalterados. **PRESTE MUITA ATENÇÃO NISSO.**
