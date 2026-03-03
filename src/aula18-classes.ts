// AULA 18: Classes e Encapsulamento em TypeScript
// Objetivo: Proteger dados (private/protected) e organizar a lógica em "moldes".

/**
 * Classe que representa uma Empresa.
 * Demonstra o uso de modificadores de acesso para proteger o estado interno.
 */
export class Enterprise {
  // 'public' permite acesso de fora da classe. 'readonly' impede alteração após o valor ser definido.
  public readonly name: string;

  // 'private' restringe o acesso APENAS aos métodos desta classe.
  // Ninguém de fora pode deletar ou substituir a lista diretamente.
  private readonly collaborators: Collaborator[] = [];

  // 'protected' é como o private, mas permite que classes "filhas" (herança) vejam o dado.
  protected readonly cnpj: string;

  // O constructor inicializa os atributos básicos da empresa.
  constructor(name: string, cnpj: string) {
    this.name = name;
    this.cnpj = cnpj;
  }

  // MÉTODO PÚBLICO: A única "porta de entrada" permitida para adicionar colaboradores.
  // Isso garante que a regra de negócio da empresa seja respeitada.
  addCollaborator(collaborator: Collaborator): void {
    this.collaborators.push(collaborator);
  }

  // MÉTODO PÚBLICO: Exibe os dados protegidos de forma controlada.
  showCollaborators(): void {
    for (const collaborator of this.collaborators) {
      console.log(collaborator);
    }
  }
}

/**
 * Classe que representa um Colaborador.
 * Demonstra o "Constructor Assignment" (atalho do TypeScript).
 */
export class Collaborator {
  constructor(
    // Ao colocar 'public readonly' aqui, o TS já cria o atributo e o inicializa sozinho.
    public readonly name: string,
    public readonly lastname: string
  ) {}
}

// --- USO PRÁTICO (Instanciação) ---

// Criando a empresa (objeto real baseado no molde 'Enterprise')
const enterprise1 = new Enterprise('Udemy', '11.111.111/0001-11');

// Criando os colaboradores
const collaborator1 = new Collaborator('Daniel', 'Daciolo');
const collaborator2 = new Collaborator('John', 'Jones');
const collaborator3 = new Collaborator('Smith', 'Turner');

// Usando o método público para modificar o estado interno privado
enterprise1.addCollaborator(collaborator1);
enterprise1.addCollaborator(collaborator2);
enterprise1.addCollaborator(collaborator3);

// Exibindo os resultados
enterprise1.showCollaborators();

// Log do objeto inteiro para ver a estrutura final
console.log(enterprise1);
