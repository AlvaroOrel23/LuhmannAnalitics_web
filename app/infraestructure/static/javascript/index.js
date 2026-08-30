  const btn = document.getElementById('menu-btn');
  const menu = document.getElementById('menu-lista');

  btn.addEventListener('click',() => {
    //Altener entre ocultar y mostrar como flexbox
    menu.classList.toggle('hidden');
    menu.classList.toggle('flex');
  });
