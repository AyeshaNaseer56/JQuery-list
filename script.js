$(document).ready(function(){

    
    $("#add-btn").on("click", function(){
        let task = $("#task-input").val();

        if(task !== ""){
            $("#task-list").append(`
                <li>
                    <input type="checkbox">
                    <span>${task}</span>
                    <span class="delete">X</span>
                </li>
            `);
            $("#task-input").val("");
        }
    });

    
    $("#task-input").keypress(function(e){
        if(e.which === 13){
            $("#add-btn").click();
        }
    });

   
    $(document).on("click", ".delete", function(){
        $(this).parent().remove();
    });

    
    $(document).on("change", "input[type='checkbox']", function(){
        $(this).parent().toggleClass("completed");
    });

});