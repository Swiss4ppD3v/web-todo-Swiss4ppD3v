function checkNull<Type extends HTMLElement>(selector: string) {
  const element = document.querySelector<Type>(selector) // selector = id
  if (!element) {
    throw new Error('Type of element is Null')
  }
  return element
}

const input = checkNull<HTMLInputElement>('#todo-input')
const addButton = checkNull<HTMLButtonElement>('#add-todo-button')
const todoList = checkNull<HTMLUListElement>('#todo-elements')
const errorMessage = checkNull<HTMLParagraphElement>('#error-message')

const todos: string[] = JSON.parse(localStorage.getItem('todo') || '[]')

function showError(message: string): void {
  errorMessage.textContent = message
  errorMessage.hidden = false
}

function clearError(): void {
  errorMessage.textContent = ''
  errorMessage.hidden = true
}

function addTodo(): void {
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
  localStorage.setItem('todo', JSON.stringify(todos))
}

addButton.addEventListener('click', addTodo)

input.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    addTodo()
  }
})

todos.forEach((text) => {
  const li = document.createElement('li')
  li.className = 'do-list'
  li.textContent = text

  todoList.appendChild(li)
})
