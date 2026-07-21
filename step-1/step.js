    let todoList = JSON.parse(localStorage.getItem('my_todos')) || [{
      id: 1,
      text: "完成待办事项列表练习",
      completed: false
    }];

    let currentFilter = 'all';

    const inputEl = document.getElementById('todo-input');//输入框
    const addBtn = document.querySelector('.button');//添加
    const listWrap = document.getElementById('listWrap');//列表容器
    const countText = document.getElementById('count-text');//数字统计
    const clearBtn = document.getElementById('clear-btn');

    const btnAll = document.getElementById('btn-all');
    const btnActive = document.getElementById('btn-active');
    const btnCompleted = document.getElementById('btn-completed');

  
    function saveData() {
      localStorage.setItem('my_todos', JSON.stringify(todoList));
    }

    function render() {
      listWrap.innerHTML = '';

      for (let i = 0; i < todoList.length; i++) {
        const item = todoList[i];

        if (currentFilter === 'active' && item.completed === true) continue;
        if (currentFilter === 'completed' && item.completed === false) continue;

        const li = document.createElement('div');
        li.className = 'list-item';
        li.innerHTML = `
        <div class="item-left">
            <input type="checkbox" ${item.completed ? 'checked' : ''} data-id="${item.id}">
            <span class="todo-text ${item.completed ? 'completed-text' : ''}" data-id="${item.id}">${item.text}</span>
        </div>
        <span class="delete-btn" data-id="${item.id}">×</span>
    `;
        listWrap.appendChild(li);
      }

      updateCount();
      saveData(); 
    }

     //未完成
    function updateCount() {
      let count = 0;
      for (let i = 0; i < todoList.length; i++) {
        if (todoList[i].completed === false) {
          count++;
        }
      }
      countText.innerText = `还剩 ${count} 条未完成`;
    }

    //待办
    function addTodo() {
      const text = inputEl.value.trim();
      if (text === '') return;

      todoList.push({
        id: Date.now(),
        text: text,
        completed: false
      });

      inputEl.value = '';
      render();
    }
    //按钮添加
    addBtn.addEventListener('click', addTodo);
    //回车添加
    inputEl.addEventListener('keypress', function (e) {
      if (e.key === 'Enter') addTodo();
    });



    listWrap.addEventListener('click', function (e) {
      const target = e.target;
      const id = Number(target.dataset.id);

      if (target.classList.contains('delete-btn')) {
        todoList = todoList.filter(item => item.id !== id);
        render();
      }
      if (target.type === 'checkbox') {
        for (let i = 0; i < todoList.length; i++) {
          if (todoList[i].id === id) {
            todoList[i].completed = target.checked;
            break;
          }
        }
        render();
      }
    });

    // --- 2. 功能二：双击编辑内容 ---
    listWrap.addEventListener('dblclick', function (e) {
      const target = e.target;
    
      if (target.classList.contains('todo-text')) {
        const id = Number(target.dataset.id);

      
        for (let i = 0; i < todoList.length; i++) {
          if (todoList[i].id === id) {
           
            const newText = prompt('修改待办事项：', todoList[i].text);
            if (newText !== null && newText.trim() !== '') {
              todoList[i].text = newText.trim();
              render();
            }
            break;
          }
        }
      }
    });

    // --- 3. 功能三：清除已完成 ---
    clearBtn.addEventListener('click', function () {
     
      todoList = todoList.filter(item => item.completed === false);
      render();
    });

    
    btnAll.addEventListener('click', function () {
      currentFilter = 'all';
      btnAll.className = 'filter-btn active';
      btnActive.className = 'filter-btn';
      btnCompleted.className = 'filter-btn';
      render();
    });

    btnActive.addEventListener('click', function () {
      currentFilter = 'active';
      btnAll.className = 'filter-btn';
      btnActive.className = 'filter-btn active';
      btnCompleted.className = 'filter-btn';
      render();
    });

    btnCompleted.addEventListener('click', function () {
      currentFilter = 'completed';
      btnAll.className = 'filter-btn';
      btnActive.className = 'filter-btn';
      btnCompleted.className = 'filter-btn active';
      render();
    });

    render();