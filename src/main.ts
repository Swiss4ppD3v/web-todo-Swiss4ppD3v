const input = document.getElementById('todo-input') as HTMLInputElement
const addButton = document.getElementById(
  'add-todo-button',
) as HTMLButtonElement
const todoList = document.getElementById('todo-elements') as HTMLUListElement
const errorMessage = document.getElementById(
  'error-message',
) as HTMLParagraphElement

const todos: string[] = JSON.parse(localStorage.getItem('do-list') || '[]')

function showError(message: string): void {
  errorMessage.textContent = message
  errorMessage.hidden = false
}

function clearError(): void {
  errorMessage.textContent = ''
  errorMessage.hidden = true
}

function addAndRemoveTodo(): void {
  const text = input.value.trim()

  if (text === '') {
    showError('Please enter a task before adding it.')
    return
  }

  clearError()

  const li = document.createElement('li')

  li.className = 'do-list'
  li.textContent = text

  todoList.appendChild(li)

  input.value = ''
  input.focus()
  todos.push(text)
  localStorage.setItem('do-list', JSON.stringify(todos))
}

addButton.addEventListener('click', addAndRemoveTodo)

input.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    addAndRemoveTodo()
  }
})

todos.forEach((text) => {
  const li = document.createElement('li')
  li.className = 'do-list'
  li.textContent = text

  todoList.appendChild(li)
})
