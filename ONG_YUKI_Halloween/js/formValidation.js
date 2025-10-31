// formValidation.js - validates the contact form and stores messages in localStorage
export function initFormValidation(form){
  const name = form.querySelector('#name');
  const email = form.querySelector('#email');
  const message = form.querySelector('#message');
  const messagesList = document.getElementById('messages');

  function showErrors(field, msg){
    const err = form.querySelector(`[data-error-for="${field.id}"]`);
    if(err) err.textContent = msg || '';
    if(msg) field.classList.add('field-error'); else field.classList.remove('field-error');
  }

  function validate(){
    let ok = true;
    // name
    if(!name.value.trim()){
      showErrors(name, 'Nome é obrigatório.');
      ok = false;
    } else {
      showErrors(name, '');
    }
    // email
    const emailVal = email.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailVal){
      showErrors(email, 'E-mail é obrigatório.');
      ok = false;
    } else if(!emailPattern.test(emailVal)){
      showErrors(email, 'Formato de e-mail inválido.');
      ok = false;
    } else {
      showErrors(email, '');
    }
    // message
    if(!message.value.trim()){
      showErrors(message, 'Mensagem é obrigatória.');
      ok = false;
    } else if(message.value.trim().length < 10){
      showErrors(message, 'Mensagem muito curta (mínimo 10 caracteres).');
      ok = false;
    } else {
      showErrors(message, '');
    }
    return ok;
  }

  function loadMessages(){
    const raw = localStorage.getItem('yuki_messages');
    const arr = raw ? JSON.parse(raw) : [];
    renderMessages(arr);
  }

  function renderMessages(arr){
    if(!messagesList) return;
    messagesList.innerHTML = '';
    if(arr.length === 0){
      messagesList.innerHTML = '<li class="small">Nenhuma mensagem ainda.</li>';
      return;
    }
    arr.slice().reverse().forEach(m=>{
      const li = document.createElement('li');
      li.className = 'msg-item';
      li.textContent = `${m.name} — ${m.email}: ${m.message}`;
      messagesList.appendChild(li);
    });
  }

  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    if(!validate()) return;
    // persist to localStorage
    const raw = localStorage.getItem('yuki_messages');
    const arr = raw ? JSON.parse(raw) : [];
    arr.push({ name: name.value.trim(), email: email.value.trim(), message: message.value.trim(), createdAt: new Date().toISOString() });
    localStorage.setItem('yuki_messages', JSON.stringify(arr));
    // feedback
    form.reset();
    loadMessages();
    alert('Mensagem salva localmente! (não enviada a servidor)');
  });

  // live validation feedback
  [name,email,message].forEach(f=>{
    f.addEventListener('input', ()=> validate());
  });

  loadMessages();
}
