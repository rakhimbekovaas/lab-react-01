# Lab 1.1: Declarative vs Imperative Programming Comparison

**Student Name:** [Сагыныш]
**Student ID:** [250765]
**Date:** 15 2026

## 1. Императивный подход (jQuery)

В jQuery реализации я напрямую манипулировала DOM:

```javascript
$('#toggleBtn').click(function() {
    if ($('#textParagraph').hasClass('highlight')) {
        $('#textParagraph').removeClass('highlight');
        $('#toggleBtn').text('Add Highlight');
    } else {
        $('#textParagraph').addClass('highlight');
        $('#toggleBtn').text('Remove Highlight');
    }
});
Особенности императивного подхода:

Прямое взаимодействие с DOM деревом

Ручное отслеживание состояния элемента

Пошаговое описание каждого действия

Декларативный подход (React)
В React реализации я использовала состояние:
const [isHighlighted, setIsHighlighted] = useState(false);

const toggleHighlight = () => {
    setIsHighlighted(!isHighlighted);
};

return (
    <div>
        <button onClick={toggleHighlight}>
            {isHighlighted ? 'Remove Highlight' : 'Add Highlight'}
        </button>
        <p className={isHighlighted ? 'highlight' : ''}>
            Текст параграфа
        </p>
    </div>
);
Особенности декларативного подхода:

Описание интерфейса в зависимости от состояния

Автоматическое обновление DOM при изменении состояния

Нет прямых манипуляций с DOM

Масштабируемость
Декларативный подход лучше масштабируется потому что:

Централизованное состояние

Автоматическая синхронизация

Компонентный подход

Легкость поддержки кода

### Файл 2: `view_layer_explanation.md` (в папке task2)
**Удалите всё и вставьте ЭТОТ код:**
```markdown
# Lab 1.2: React as View Layer - Counter Application

## 1. React как View Layer

Как указано в разделе **"React is just the view layer"**, React занимается только отображением интерфейса:

```jsx
function Counter() {
    const [count, setCount] = useState(0);
    
    return (
        <div>
            <h2>{count}</h2>
            <button onClick={() => setCount(count + 1)}>+</button>
            <button onClick={() => setCount(count - 1)}>-</button>
        </div>
    );
}