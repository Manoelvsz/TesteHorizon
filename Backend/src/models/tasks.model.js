class Task{ //O construtor recebe os dados e cria variaveis de instancia
    constructor(id, title, description = " ") {
        this.id = id;
        this.title = title;
        this.description = description;
        this.completed = false;
        this.createdAt  = new Date().toISOString();

    } 
      

    update({title, description,completed}) {  //Atualiza somente os dados que foram informados 
    if (title !== undefined) this.title = title;
    if (description !== undefined) this.description = description;
    if (completed !== undefined) this.completed = completed;
      
    }   
}



/* O TaskRepository é responsável por armazenar e gerenciar as tarefas da aplicação.
-Realiza operações de Create, Find, Update e Delete.
-As tarefas são armazenadas temporariamente em um array, 
 funcionando como um banco de dados em memória.
 */


class TaskRepository {
constructor () {
    this.tasks = [];
    this.nextId = 1;

}

findAll() {
    return this.tasks;  
}

findById(id) {
    return this.tasks.find(task => task.id === Number(id));
}

create(title, description) {
    const task = new Task(this.nextId++, title, description);
    this.tasks.push(task);
    return task;
}

update(id, data) {
    const task = this.findById(id);
    if (!task) return null;
    task.update(data);
    return task;
}

delete(id) {
    const index = this.tasks.findIndex(task => task.id === Number(id));
    if (index === -1)  return false;
        this.tasks.splice(index, 1);
        return true;
    }   
}

module.exports = new TaskRepository();