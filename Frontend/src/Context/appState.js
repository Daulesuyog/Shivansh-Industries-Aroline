export const initialData = {
    products:[],
    adminProducts:[],
    orders:[],
    order:null,
    customers:[],
    customer:null,
    quotations:[],
    stats:null
};

export const emptyOrder = {
  customerName: "",
  contact: "",
  phone: "",
  email: "",
  deliveryCity: "",
  deliveryAddress: "",
  buyerMessage: "",
  consent: false
};

export const emptyProduct = {
    productName: '',
    size: '250ml', 
    productCode: '', 
    description: '', 
    imageUrl: '', 
    price: '', 
    minimumOrderQuantity: '' 
}

export const SIZES = ['250ml', '500ml', '1L'];

export const BOX = { '250ml': 48, '500ml': 24, '1L': 12 };

export const NEXT = {
  'New': ['Under Review', 'Cancelled'], 'Under Review': ['Quotation Sent', 'Cancelled'],
  'Quotation Sent': ['Confirmed', 'Cancelled'], 'Confirmed': ['Processing', 'Cancelled'],
  'Processing': ['Dispatched', 'Cancelled'], 'Dispatched': ['Delivered'], 'Delivered': [], 'Cancelled': []
};

export const IMAGES = {
  "250ml": "/250.jpg",
  "500ml": "/500.jpg",
  "1L": "/1000.jpg"
};