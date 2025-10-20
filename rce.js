const btn = React.createElement("button",
    {
        style: {
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px'
        },
        onClick: () => {
            alert("Bạn đã nhấn button!")
        }
    },
    "Nhấn tôi");

const card = React.createElement("div", { className: "card" },
    React.createElement("h2", {}, "Thông tin"),
    React.createElement("p", {}, "Đây là một card đơn giản")
)

const products = [
    {
        name: "Sản phẩm 1",
        price: 100000
    },
    {
        name: "Sản phẩm 2",
        price: 200000
    },
    {
        name: "Sản phẩm 3",
        price: 150000
    },
]

const list = React.createElement("div", {},
    React.createElement("h1", {}, "Danh sách sản phẩm"),
    React.createElement("ul", {},
        products.map((item, index) => {
            return React.createElement("li", { key: index }, `${item.name} - ${item.price.toLocaleString('vi-VN')}đ`)
        })
    )
)

const wrapper = React.createElement(React.Fragment, {}, btn, card, list);
const root = ReactDOM.createRoot(document.querySelector("#root"));

root.render(wrapper)