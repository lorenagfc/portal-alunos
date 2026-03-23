# 🎓 Portal de Gestão de Alunos

Aplicação web desenvolvida para gerenciamento de alunos, permitindo cadastro, listagem, edição e exclusão de registros com persistência em nuvem utilizando Firebase (Firestore).

---

## 🚀 Tecnologias utilizadas

- React
- TypeScript
- Vite
- Firebase (Firestore)
- Tailwind CSS

---

## 📌 Funcionalidades

- ✅ Cadastro de alunos
- ✅ Listagem de alunos
- ✅ Edição de dados
- ✅ Exclusão com confirmação
- ✅ Ordenação alfabética automática
- ✅ Validação de formulário
- ✅ Feedback visual (mensagens de sucesso e erro)
- ✅ Destaque do aluno em edição
- ✅ Cancelamento de edição
- ✅ Seleção de curso via dropdown
- ✅ Interface responsiva

---

## 🎨 Interface

- Layout responsivo
- Estilização com Tailwind CSS
- Tipografia personalizada (The Mix)
- Feedback visual para ações do usuário

---

## 🧠 Estrutura do projeto

```
src/
  components/
    StudentForm.tsx
    StudentList.tsx
  pages/
    Home.tsx
  services/
    studentService.ts
  firebase/
    config.ts
  types/
    Student.ts
  App.tsx
```

---

## ⚙️ Como rodar o projeto

### 1. Clone o repositório

```bash
git clone <URL_DO_REPOSITORIO>
```

### 2. Acesse a pasta

```bash
cd portal-alunos
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Execute o projeto

```bash
npm run dev
```

---

## 🔥 Configuração do Firebase

Para rodar o projeto corretamente, é necessário configurar o Firebase:

1. Acesse o Firebase Console  
2. Crie um projeto  
3. Ative o Firestore Database  
4. Copie as credenciais  
5. Cole no arquivo:

```
src/firebase/config.ts
```

---

## 📷 Preview

![Preview 1](./image-1.png)

![Preview 2](./image-2.png)

---

## 👩‍💻 Autora

Desenvolvido por **Lorena Coelho**