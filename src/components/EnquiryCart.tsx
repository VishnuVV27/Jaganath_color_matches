import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'

export function EnquiryCart() {
  const { items, removeItem, updateQty, clearCart, total, count, isOpen, setOpen } = useCart()
  const { toast } = useToast()

  const sendWhatsApp = () => {
    if (!items.length) return
    const lines = items.map(i => {
      const price = i.type === 'wholesale' ? i.product.wholesale : i.product.mrp
      return `• ${i.product.name} (${i.product.pack_size}) × ${i.qty} boxes = ₹${(price * i.qty).toLocaleString('en-IN')}`
    })
    const gst = total * 0.12
    const msg = encodeURIComponent(
      `Hi, I'd like to place a bulk enquiry:\n\n${lines.join('\n')}\n\nSubtotal: ₹${total.toLocaleString('en-IN')}\n+12% GST: ₹${gst.toLocaleString('en-IN', { maximumFractionDigits: 0 })}\nEstimated Total: ₹${(total + gst).toLocaleString('en-IN', { maximumFractionDigits: 0 })}\n\nPlease confirm availability and shipping timeline.`
    )
    window.open(`https://wa.me/${import.meta.env.VITE_CONTACT_PHONE}?text=${msg}`, '_blank')
    toast('Opening WhatsApp with your enquiry...', 'success')
    clearCart()
    setOpen(false)
  }

  return (
    <>
      {/* Floating badge */}
      <AnimatePresence>
        {count > 0 && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            onClick={() => setOpen(true)}
            className="fixed bottom-[5.5rem] left-4 z-[600] flex items-center gap-2.5 px-4 py-3 rounded-full
              dark:bg-[#0F1019] bg-white border border-[--border-hover] shadow-xl backdrop-blur-md
              text-sm font-bold text-[--text] hover:scale-105 transition-transform"
            aria-label={`View enquiry cart with ${count} items`}
          >
            <span className="text-base">🛒</span>
            <span>Your Enquiry</span>
            <span className="w-6 h-6 rounded-full bg-[--accent] text-[#0A1018] text-xs font-extrabold flex items-center justify-center">
              {count}
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="cart-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[700] bg-black/40 backdrop-blur-sm"
            />
            {/* Panel */}
            <motion.div
              key="cart-panel"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 350, damping: 35 }}
              className="fixed right-0 top-0 bottom-0 z-[701] w-full max-w-[420px]
                dark:bg-[#0A0B12] bg-white border-l border-[--border] shadow-2xl
                flex flex-col overflow-hidden"
              role="dialog"
              aria-label="Enquiry cart"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-[--border]">
                <div>
                  <h2 className="font-display font-bold text-lg dark:text-white text-[#0C0E15]">Your Enquiry</h2>
                  <p className="text-xs text-[--text-dim] mt-0.5">{count} item{count !== 1 ? 's' : ''} · Send all at once on WhatsApp</p>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  className="w-9 h-9 rounded-full dark:bg-white/8 bg-black/8 border border-[--border] flex items-center justify-center text-sm hover:rotate-90 transition-transform duration-300"
                  aria-label="Close cart"
                >✕</button>
              </div>

              {/* Items */}
              <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-3">
                {items.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full gap-4 text-[--text-dim]">
                    <span className="text-5xl">🛒</span>
                    <p className="text-sm font-semibold">No products added yet.</p>
                    <p className="text-xs text-center">Browse products and click "Add to Enquiry" to build your order.</p>
                  </div>
                ) : (
                  <AnimatePresence>
                    {items.map(item => {
                      const price = item.type === 'wholesale' ? item.product.wholesale : item.product.mrp
                      return (
                        <motion.div
                          key={item.product.id}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: 40, height: 0, marginBottom: 0 }}
                          transition={{ duration: 0.3 }}
                          className="flex gap-3 dark:bg-white/[0.03] bg-black/[0.03] border border-[--border] rounded-2xl p-3"
                        >
                          <img src={item.product.image} alt={item.product.name} className="w-16 h-16 object-cover rounded-xl flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <p className="font-display font-bold text-sm dark:text-white text-[#0C0E15] truncate">{item.product.name}</p>
                            <p className="text-[0.65rem] text-[--text-dim] mt-0.5">{item.product.pack_size} · {item.type}</p>
                            <div className="flex items-center justify-between mt-2">
                              {/* Qty stepper */}
                              <div className="flex items-center gap-1.5">
                                <button
                                  onClick={() => updateQty(item.product.id, item.qty - 1)}
                                  className="w-7 h-7 rounded-full dark:bg-white/10 bg-black/10 text-sm font-bold flex items-center justify-center hover:bg-[--accent] hover:text-white transition-colors"
                                  aria-label="Decrease quantity"
                                >−</button>
                                <span className="text-sm font-bold w-6 text-center dark:text-white text-[#0C0E15]">{item.qty}</span>
                                <button
                                  onClick={() => updateQty(item.product.id, item.qty + 1)}
                                  className="w-7 h-7 rounded-full dark:bg-white/10 bg-black/10 text-sm font-bold flex items-center justify-center hover:bg-[--accent] hover:text-white transition-colors"
                                  aria-label="Increase quantity"
                                >+</button>
                              </div>
                              <div className="text-right">
                                <div className="text-sm font-bold text-[--accent]">₹{(price * item.qty).toLocaleString('en-IN')}</div>
                                <div className="text-[0.6rem] text-[--text-dim]">₹{price}/box</div>
                              </div>
                            </div>
                          </div>
                          <button
                            onClick={() => removeItem(item.product.id)}
                            className="self-start text-[--text-dim] hover:text-red-400 transition-colors text-xs mt-0.5"
                            aria-label={`Remove ${item.product.name}`}
                          >✕</button>
                        </motion.div>
                      )
                    })}
                  </AnimatePresence>
                )}
              </div>

              {/* Footer */}
              {items.length > 0 && (
                <div className="px-6 py-5 border-t border-[--border] flex flex-col gap-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-[--text-dim] font-medium">Subtotal</span>
                    <span className="font-bold dark:text-white text-[#0C0E15]">₹{total.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-xs text-[--text-dim]">
                    <span>+12% GST (estimated)</span>
                    <span>₹{(total * 0.12).toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
                  </div>
                  <div className="h-px bg-[--border]" />
                  <div className="flex justify-between font-bold">
                    <span className="dark:text-white text-[#0C0E15]">Estimated Total</span>
                    <span className="text-[--accent] text-lg">₹{(total * 1.12).toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
                  </div>
                  <button
                    onClick={sendWhatsApp}
                    className="w-full py-4 rounded-full bg-[#22B95F] text-white font-bold text-sm tracking-[0.12em] uppercase
                      hover:-translate-y-0.5 hover:shadow-[0_14px_40px_rgba(34,185,95,0.4)] active:scale-[0.98]
                      transition-all duration-300"
                  >
                    💬 Send Enquiry on WhatsApp
                  </button>
                  <button onClick={clearCart} className="text-xs text-[--text-dim] hover:text-red-400 transition-colors text-center">
                    Clear all items
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
