// ===============================
// 가족 오늘의 할 일
// ===============================

const todoInput = document.getElementById("todoInput");
const ownerSelect = document.getElementById("owner");
const importantCheck = document.getElementById("important");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");
const searchInput = document.getElementById("searchInput");

const totalCount = document.getElementById("totalCount");
const doneCount = document.getElementById("doneCount");
const remainCount = document.getElementById("remainCount");

const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");

const todayDate = document.getElementById("todayDate");

let todos = [];

// ===============================
// 오늘 날짜
// ===============================

function showDate(){

    const now = new Date();

    const week = ["일","월","화","수","목","금","토"];

    todayDate.innerHTML =
        `${now.getFullYear()}년 ${now.getMonth()+1}월 ${now.getDate()}일 (${week[now.getDay()]})`;

}

// ===============================
// 저장
// ===============================

function saveTodos(){

    localStorage.setItem("familyTodos",JSON.stringify(todos));

}

// ===============================
// 불러오기
// ===============================

function loadTodos(){

    const data = localStorage.getItem("familyTodos");

    if(data){

        todos = JSON.parse(data);

    }

}

// ===============================
// 화면 출력
// ===============================

function renderTodos(){

    todoList.innerHTML="";

    const keyword = searchInput.value.toLowerCase();

    let completed=0;

    let showTotal=0;

    todos.forEach((todo,index)=>{

        if(!todo.text.toLowerCase().includes(keyword)){
            return;
        }

        showTotal++;

        if(todo.completed){
            completed++;
        }

        const li=document.createElement("li");

        li.className="todo";

        if(todo.important){
            li.classList.add("important");
        }

        li.innerHTML=`

        <div class="left">

            <input type="checkbox" ${todo.completed ? "checked" : ""}>

            <span class="task ${todo.completed ? "completed":""}">
            ${todo.text}
            </span>

        </div>

        <div>

            <span class="owner">${todo.owner}</span>

            <button class="delete">삭제</button>

        </div>

        `;

        const check = li.querySelector("input");

        check.addEventListener("change",()=>{

            todo.completed = check.checked;

            saveTodos();

            renderTodos();

        });

        const delBtn = li.querySelector(".delete");

        delBtn.addEventListener("click",()=>{

            if(confirm("삭제하시겠습니까?")){

                todos.splice(index,1);

                saveTodos();

                renderTodos();

            }

        });

        todoList.appendChild(li);

    });

    updateSummary();

}

// ===============================
// 통계
// ===============================

function updateSummary(){

    const total=todos.length;

    const done=todos.filter(t=>t.completed).length;

    const remain=total-done;

    totalCount.innerHTML=total;

    doneCount.innerHTML=done;

    remainCount.innerHTML=remain;

    const percent= total===0 ? 0 : Math.round(done/total*100);

    progressFill.style.width=percent+"%";

    progressText.innerHTML=percent+"% 완료";

}

// ===============================
// 추가
// ===============================

function addTodo(){

    const text=todoInput.value.trim();

    if(text===""){

        alert("할 일을 입력하세요.");

        return;

    }

    todos.unshift({

        text:text,

        owner:ownerSelect.value,

        important:importantCheck.checked,

        completed:false

    });

    saveTodos();

    renderTodos();

    todoInput.value="";

    importantCheck.checked=false;

    todoInput.focus();

}

// ===============================
// 이벤트
// ===============================

addBtn.addEventListener("click",addTodo);

todoInput.addEventListener("keypress",(e)=>{

    if(e.key==="Enter"){

        addTodo();

    }

});

searchInput.addEventListener("input",renderTodos);

// ===============================
// 시작
// ===============================

showDate();

loadTodos();

renderTodos();