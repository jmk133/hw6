// TodoItem.tsx (또는 App.tsx 상단에 작성하셔도 됩니다)
interface TodoItemProps {
    todo: string;
    idx: number;
    onRemove: (idx: number) => void;
  }
  
  function TodoItem({ todo, idx, onRemove }: TodoItemProps) {
    return (
      <li>
        <span>{todo}</span>
        {/* 클릭 시 부모에게 받은 삭제 함수에 현재 인덱스를 넘겨 실행합니다 */}
        <button onClick={() => onRemove(idx)}>X</button>
      </li>
    );
  }
  
  export default TodoItem;