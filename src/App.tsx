/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, useEffect } from 'react';
import { Search, Book, ShoppingCart, Info, Tag, X, Plus, Minus, Trash2, ChevronLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface BookData {
  sr_no: number;
  code: string;
  book_name: string;
  subject: string;
  original_price: number;
  discount: string;
  discounted_price: number;
}

interface CartItem extends BookData {
  quantity: number;
}

import booksData from './books.json';

const BOOKS: BookData[] = booksData;

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('سب');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState<BookData | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [customerInfo, setCustomerInfo] = useState({ name: '', phone: '', address: '' });

  const handleCheckout = () => {
    const message = `*نیا آرڈر*\n\n` +
      `*نام:* ${customerInfo.name}\n` +
      `*فون:* ${customerInfo.phone}\n` +
      `*پتہ:* ${customerInfo.address}\n\n` +
      `*کتب:*\n` +
      cart.map(item => `- ${item.book_name} (${item.quantity}x) = Rs. ${item.discounted_price * item.quantity}`).join('\n') +
      `\n\n*کل رقم:* Rs. ${cartTotal}`;
    
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/923000000000?text=${encodedMessage}`, '_blank');
    setCart([]);
    setIsCheckoutOpen(false);
    setIsCartOpen(false);
    alert('آپ کا آرڈر واٹس ایپ پر بھیج دیا گیا ہے۔ شکریہ!');
  };

  // Load cart from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem('islamic_store_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error('Failed to parse cart', e);
      }
    }
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem('islamic_store_cart', JSON.stringify(cart));
  }, [cart]);

  const subjects = useMemo(() => {
    const subs = Array.from(new Set(BOOKS.map(b => b.subject)));
    return ['سب', ...subs];
  }, []);

  const filteredBooks = useMemo(() => {
    return BOOKS.filter(book => {
      const matchesSearch = book.book_name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           book.code.includes(searchTerm);
      const matchesSubject = selectedSubject === 'سب' || book.subject === selectedSubject;
      return matchesSearch && matchesSubject;
    });
  }, [searchTerm, selectedSubject]);

  const addToCart = (book: BookData) => {
    setCart(prev => {
      const existing = prev.find(item => item.sr_no === book.sr_no);
      if (existing) {
        return prev.map(item => item.sr_no === book.sr_no ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...book, quantity: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.sr_no !== id));
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.sr_no === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.discounted_price * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen pb-12 islamic-pattern font-urdu">
      {/* Header */}
      <header className="bg-[#1a3a3a] text-[#c5a059] py-8 px-4 shadow-2xl border-b-4 border-[#c5a059] sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-4 cursor-pointer"
            onClick={() => {
              setSearchTerm('');
              setSelectedSubject('سب');
            }}
          >
            <div className="bg-[#c5a059] p-3 rounded-full shadow-inner">
              <Book size={32} className="text-[#1a3a3a]" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-wider">اسلامک بک سٹور</h1>
          </motion.div>

          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="relative flex-grow md:w-96">
              <input
                type="text"
                placeholder="کتاب کا نام یا کوڈ تلاش کریں..."
                className="w-full py-3 px-12 rounded-full glass-card border-2 border-[#c5a059] focus:outline-none focus:ring-4 focus:ring-[#c5a059]/30 text-right text-lg placeholder:text-gray-400"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#c5a059]" size={24} />
            </div>

            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative bg-[#c5a059] text-[#1a3a3a] p-3 rounded-full shadow-lg hover:scale-110 transition-transform"
            >
              <ShoppingCart size={28} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center font-bold border-2 border-[#1a3a3a]">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto mt-8 px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-[#1a3a3a] to-[#2c5e5e] rounded-3xl p-8 text-center shadow-xl border-2 border-[#c5a059]/50"
        >
          <h2 className="text-2xl md:text-3xl text-white mb-4">علم کی روشنی پھیلائیں</h2>
          <p className="text-[#c5a059] text-lg">ہمارے پاس مستند اسلامی کتب کا وسیع ذخیرہ موجود ہے</p>
        </motion.div>
      </section>

      {/* Filters */}
      <div className="max-w-6xl mx-auto mt-8 px-4 overflow-x-auto">
        <div className="flex gap-3 pb-4">
          {subjects.map((subject) => (
            <button
              key={subject}
              onClick={() => setSelectedSubject(subject)}
              className={`px-6 py-2 rounded-full whitespace-nowrap transition-all duration-300 border-2 ${
                selectedSubject === subject 
                ? 'bg-[#c5a059] text-[#1a3a3a] border-[#c5a059] shadow-lg scale-105' 
                : 'bg-white text-[#1a3a3a] border-gray-200 hover:border-[#c5a059]'
              }`}
            >
              {subject}
            </button>
          ))}
        </div>
      </div>

      {/* Book Grid */}
      <main className="max-w-6xl mx-auto mt-6 px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredBooks.map((book) => (
              <motion.div
                layout
                key={book.sr_no}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -5 }}
                className="glass-card rounded-2xl overflow-hidden shadow-lg border border-[#c5a059]/20 flex flex-col"
              >
                <div className="bg-[#1a3a3a] p-4 flex justify-between items-center">
                  <span className="text-xs text-[#c5a059] font-mono">#{book.code}</span>
                  <div className="bg-[#c5a059] text-[#1a3a3a] text-[10px] px-2 py-1 rounded-md font-bold">
                    {book.subject}
                  </div>
                </div>
                
                <div 
                  className="p-5 flex-grow flex flex-col cursor-pointer"
                  onClick={() => setSelectedBook(book)}
                >
                  <h3 className="text-xl font-bold text-[#1a3a3a] mb-4 leading-relaxed min-h-[3.5rem]">
                    {book.book_name}
                  </h3>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between items-center text-sm text-gray-500">
                      <span className="flex items-center gap-1"><Info size={14}/> اصل قیمت:</span>
                      <span className="line-through serif-text">Rs. {book.original_price}</span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="flex items-center gap-1 text-[#1a3a3a] font-bold"><Tag size={16} className="text-[#c5a059]"/> رعایت:</span>
                      <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded-full text-sm font-bold serif-text">
                        {book.discount} OFF
                      </span>
                    </div>
                  </div>

                  <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-400">فائنل قیمت</p>
                      <p className="text-2xl font-black text-[#1a3a3a] serif-text">Rs. {book.discounted_price}</p>
                    </div>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(book);
                      }}
                      className="bg-[#1a3a3a] hover:bg-[#2c5e5e] text-[#c5a059] p-3 rounded-xl transition-colors shadow-md group"
                    >
                      <ShoppingCart size={20} className="group-hover:scale-110 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredBooks.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="bg-white/50 inline-block p-8 rounded-full mb-4">
              <Search size={64} className="text-gray-300 mx-auto" />
            </div>
            <h3 className="text-2xl text-gray-500">معذرت! کوئی کتاب نہیں ملی۔</h3>
            <p className="text-gray-400 mt-2">براہ کرم کوئی دوسرا نام یا کوڈ تلاش کریں۔</p>
          </motion.div>
        )}
      </main>

      {/* Footer Info */}
      <footer className="max-w-6xl mx-auto mt-12 px-4 text-center">
        <div className="py-8 border-t border-[#c5a059]/30">
          <p className="text-gray-500">© ۲۰۲۶ اسلامک بک سٹور - تمام جملہ حقوق محفوظ ہیں۔</p>
        </div>
      </footer>
      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60]"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-[70] flex flex-col"
            >
              <div className="p-6 bg-[#1a3a3a] text-[#c5a059] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <ShoppingCart size={24} />
                  <h2 className="text-2xl font-bold">آپ کا کارٹ</h2>
                </div>
                <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-white/10 rounded-full">
                  <X size={24} />
                </button>
              </div>

              <div className="flex-grow overflow-y-auto p-6 space-y-4">
                {cart.length === 0 ? (
                  <div className="text-center py-20 opacity-50">
                    <ShoppingCart size={64} className="mx-auto mb-4" />
                    <p className="text-xl">آپ کا کارٹ خالی ہے</p>
                  </div>
                ) : (
                  cart.map(item => (
                    <div key={item.sr_no} className="flex gap-4 p-4 rounded-xl bg-gray-50 border border-gray-100">
                      <div className="flex-grow">
                        <h4 className="font-bold text-[#1a3a3a] mb-1">{item.book_name}</h4>
                        <p className="text-sm text-gray-500 serif-text">Rs. {item.discounted_price}</p>
                        <div className="flex items-center gap-3 mt-3">
                          <button 
                            onClick={() => updateQuantity(item.sr_no, -1)}
                            className="p-1 rounded-md bg-white border border-gray-200 hover:border-[#c5a059]"
                          >
                            <Minus size={16} />
                          </button>
                          <span className="font-bold serif-text">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.sr_no, 1)}
                            className="p-1 rounded-md bg-white border border-gray-200 hover:border-[#c5a059]"
                          >
                            <Plus size={16} />
                          </button>
                        </div>
                      </div>
                      <div className="flex flex-col items-end justify-between">
                        <button 
                          onClick={() => removeFromCart(item.sr_no)}
                          className="text-red-500 hover:bg-red-50 p-2 rounded-lg"
                        >
                          <Trash2 size={18} />
                        </button>
                        <p className="font-bold text-[#1a3a3a] serif-text">Rs. {item.discounted_price * item.quantity}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-6 border-t border-gray-100 bg-gray-50 space-y-4">
                  <div className="flex justify-between items-center text-xl font-bold text-[#1a3a3a]">
                    <span>کل رقم:</span>
                    <span className="serif-text">Rs. {cartTotal}</span>
                  </div>
                  <button 
                    onClick={() => {
                      setIsCheckoutOpen(true);
                      setIsCartOpen(false);
                    }}
                    className="w-full bg-[#1a3a3a] text-[#c5a059] py-4 rounded-xl font-bold text-xl hover:bg-[#2c5e5e] transition-colors shadow-lg"
                  >
                    آرڈر مکمل کریں
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Book Details Modal */}
      <AnimatePresence>
        {selectedBook && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedBook(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-md z-[80]"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl bg-white rounded-3xl shadow-2xl z-[90] overflow-hidden"
            >
              <div className="relative h-48 bg-gradient-to-r from-[#1a3a3a] to-[#2c5e5e] p-8 flex items-end">
                <button 
                  onClick={() => setSelectedBook(null)}
                  className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white"
                >
                  <X size={24} />
                </button>
                <div className="text-white">
                  <span className="bg-[#c5a059] text-[#1a3a3a] px-3 py-1 rounded-full text-sm font-bold mb-2 inline-block">
                    {selectedBook.subject}
                  </span>
                  <h2 className="text-3xl font-bold">{selectedBook.book_name}</h2>
                </div>
              </div>

              <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100">
                    <p className="text-sm text-gray-500 mb-1">کتاب کا کوڈ</p>
                    <p className="text-xl font-bold text-[#1a3a3a] serif-text">#{selectedBook.code}</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100">
                    <p className="text-sm text-gray-500 mb-1">موضوع</p>
                    <p className="text-xl font-bold text-[#1a3a3a]">{selectedBook.subject}</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex justify-between items-center p-4 rounded-2xl bg-gray-50 border border-gray-100">
                    <div>
                      <p className="text-sm text-gray-500">اصل قیمت</p>
                      <p className="text-lg line-through text-gray-400 serif-text">Rs. {selectedBook.original_price}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">رعایت</p>
                      <p className="text-lg font-bold text-green-600 serif-text">{selectedBook.discount} OFF</p>
                    </div>
                  </div>
                  
                  <div className="p-6 rounded-2xl bg-[#1a3a3a]/5 border-2 border-[#c5a059]/30 text-center">
                    <p className="text-sm text-gray-500 mb-1">فائنل قیمت</p>
                    <p className="text-4xl font-black text-[#1a3a3a] serif-text">Rs. {selectedBook.discounted_price}</p>
                  </div>
                </div>
              </div>

              <div className="p-8 bg-gray-50 flex gap-4">
                <button 
                  onClick={() => {
                    addToCart(selectedBook);
                    setSelectedBook(null);
                  }}
                  className="flex-grow bg-[#1a3a3a] text-[#c5a059] py-4 rounded-2xl font-bold text-xl hover:bg-[#2c5e5e] transition-all flex items-center justify-center gap-3 shadow-lg"
                >
                  <ShoppingCart size={24} />
                  کارٹ میں شامل کریں
                </button>
                <button 
                  onClick={() => setSelectedBook(null)}
                  className="px-8 py-4 rounded-2xl font-bold text-xl border-2 border-gray-200 hover:border-[#c5a059] transition-all"
                >
                  بند کریں
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Checkout Modal */}
      <AnimatePresence>
        {isCheckoutOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCheckoutOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-md z-[100]"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-white rounded-3xl shadow-2xl z-[110] overflow-hidden"
            >
              <div className="p-6 bg-[#1a3a3a] text-[#c5a059] flex items-center justify-between">
                <h2 className="text-2xl font-bold">آرڈر کی تفصیلات</h2>
                <button onClick={() => setIsCheckoutOpen(false)} className="p-2 hover:bg-white/10 rounded-full">
                  <X size={24} />
                </button>
              </div>
              
              <div className="p-8 space-y-6">
                <div className="space-y-2">
                  <label className="block text-right text-gray-700 font-bold">نام</label>
                  <input 
                    type="text" 
                    className="w-full p-3 rounded-xl border-2 border-gray-100 focus:border-[#c5a059] outline-none text-right"
                    placeholder="اپنا نام لکھیں"
                    value={customerInfo.name}
                    onChange={e => setCustomerInfo({...customerInfo, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-right text-gray-700 font-bold">فون نمبر</label>
                  <input 
                    type="tel" 
                    className="w-full p-3 rounded-xl border-2 border-gray-100 focus:border-[#c5a059] outline-none text-right serif-text"
                    placeholder="03xx-xxxxxxx"
                    value={customerInfo.phone}
                    onChange={e => setCustomerInfo({...customerInfo, phone: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-right text-gray-700 font-bold">مکمل پتہ</label>
                  <textarea 
                    className="w-full p-3 rounded-xl border-2 border-gray-100 focus:border-[#c5a059] outline-none text-right h-24"
                    placeholder="گھر کا پتہ، شہر کا نام"
                    value={customerInfo.address}
                    onChange={e => setCustomerInfo({...customerInfo, address: e.target.value})}
                  />
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-2xl font-black text-[#1a3a3a] serif-text">Rs. {cartTotal}</span>
                    <span className="text-lg font-bold text-gray-500">کل رقم:</span>
                  </div>
                  <button 
                    onClick={handleCheckout}
                    disabled={!customerInfo.name || !customerInfo.phone || !customerInfo.address}
                    className="w-full bg-green-600 text-white py-4 rounded-2xl font-bold text-xl hover:bg-green-700 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                  >
                    واٹس ایپ پر آرڈر کریں
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
