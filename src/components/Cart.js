'use client'
import { useEffect, useState } from 'react';
import { getProduct } from '@/graphql/queries'
import { generateClient } from 'aws-amplify/api'
import { deleteCart, updateCart } from '@/graphql/mutations'
import { getUrl } from 'aws-amplify/storage';

export default function Cart({ cart, setError, onOpen,setSise,sise }) {
    const client = generateClient()
    const [productCache, setProductCache] = useState({});
  const [lod2, setLod2] = useState(false);
  const [lod3, setLod3] = useState(false);
  const [lod4, setLod4] = useState(false);
  const [refresh, setRefresh] = useState(false); // trigger re-render

const toggleSizeCheckbox = (productId, size) => {
  setSise((prev) => {
    const currentSizes = prev[productId] || [];
    const newSizes = currentSizes.includes(size)
      ? currentSizes.filter((s) => s !== size)
      : [...currentSizes, size];

    return {
      ...prev,
      [productId]: newSizes,
    };
  });
};
  const productCounts = cart.products.reduce((acc, id) => {
    acc[id] = (acc[id] || 0) + 1;
    return acc;
  }, {});

  const getProductFromCache = async (id) => {
    if (productCache[id]) return productCache[id];
    const res = await client.graphql({ query: getProduct, variables: { id } });
    const product = res.data.getProduct;
    setProductCache(prev => ({ ...prev, [id]: product }));
    return product;
  };

  const computeCartTotal = async (counts) => {
    let total = 0;
    for (const [id, count] of Object.entries(counts)) {
      const product = await getProductFromCache(id);
      total += product.price * count;
    }
    return total;
  };

  const handleDeleteItem = async (id) => {
    setLod4(true);
    const updatedProducts = cart.products.filter(pid => pid !== id);

    try {
      if (updatedProducts.length === 0) {
        await client.graphql({
          query: deleteCart,
          variables: { input: { id: cart.id } }
        });
      } else {
        const newCounts = updatedProducts.reduce((acc, pid) => {
          acc[pid] = (acc[pid] || 0) + 1;
          return acc;
        }, {});

        const total = await computeCartTotal(newCounts);

        await client.graphql({
          query: updateCart,
          variables: {
            input: {
              id: cart.id,
              products: updatedProducts,
              total: String(total)
            }
          }
        });
      }
      setRefresh(prev => !prev);
    } catch (error) {
        const errorMsg = error.errors?.[0]?.message || JSON.stringify(error);
          setError(errorMsg)
      onOpen();
    } finally {
      setLod4(false);
    }
  };

  const handleClearCart = async () => {
    setLod3(true);
    try {
      await client.graphql({
        query: deleteCart,
        variables: { input: { id: cart.id } }
      });
      setRefresh(prev => !prev);
    } catch (error) {
        const errorMsg = error.errors?.[0]?.message || JSON.stringify(error);
          setError(errorMsg)
      onOpen();
    } finally {
      setLod3(false);
    }
  };

  return (
    <div>
      {Object.entries(productCounts).map(([id, count], index) => (
       <CartItem
    key={id}
    id={id}
    count={count}
    cart={cart}
    client={client}
    setError={setError}
    onOpen={onOpen}
    getProductFromCache={getProductFromCache}
    computeCartTotal={computeCartTotal}
    setRefresh={setRefresh}
    toggleSizeCheckbox={toggleSizeCheckbox}
    sise={sise[id]||[]}
  />
      ))}
{
    lod3 ? (<div style={{ display: 'flex', justifyContent: 'center' }}>
                <img src='/images/loader.gif' style={{ width: 60, height: 60 }} />
              </div>):(<div style={{ marginTop: 12,marginBottom:12,display:'flex',alignItems:'center'}}>
        <button
        className=' hover:opacity-80'
          onClick={handleClearCart}
          style={{ padding: '4px 8px', background: '#ef4444', color: 'white', borderRadius: 8 }}
        >
          Clear Cart
        </button>
        <a href='/report?i=cart'>    <button
        className=' hover:opacity-80 ml-3'
          style={{ padding: '4px 8px', background: 'black', color: 'white', borderRadius: 8 }}
        >
          Report issues
        </button></a>
      
      </div>)
}
      
    </div>
  );
} 
function CartItem({ id, count, cart, client, setError, onOpen, getProductFromCache, computeCartTotal, setRefresh, toggleSizeCheckbox, sise }) {
  const [post, setPost] = useState(null);
  const [num, setNum] = useState(count);
  const [lod, setLod] = useState(false);
  const [file, setFile] = useState(false);
  const [lod2, setLod2] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      setLod(true);
      const product = await getProductFromCache(id);
      setPost(product);
        await getUrl({
                  path: "public/"+product.images[0]+".png",
                  options: {
                    validateObjectExistence: true,  // Check if object exists before creating a URL
                    expiresIn:3600,// validity of the URL, in seconds. defaults to 900 (15 minutes) and maxes at 3600 (1 hour)
                    useAccelerateEndpoint: false // Whether to use accelerate endpoint
                  },
                }).then(res=>{ 
                      setFile(res.url.toString()) 
                      setLod(false)   
                });
     
    };
    fetchProduct();
  }, []);

  const handleChangeNum = async (newCount) => {
  setLod2(true);
  setNum(newCount);

  const updatedProducts = cart.products.filter(pid => pid !== id);
  for (let i = 0; i < newCount; i++) updatedProducts.push(id);

  const newProductCounts = updatedProducts.reduce((acc, pid) => {
    acc[pid] = (acc[pid] || 0) + 1;
    return acc;
  }, {});

  try {
    const total = await computeCartTotal(newProductCounts);
    await client.graphql({
      query: updateCart,
      variables: {
        input: {
          id: cart.id,
          products: updatedProducts,
          total: String(total),
        }
      }
    });
    setRefresh(prev => !prev);
  } catch (error) {
    const errorMsg = error.errors?.[0]?.message || JSON.stringify(error);
    setError(errorMsg);
    onOpen();
  } finally {
    setLod2(false);
  }
};

    const handleIncrement = () => {
  const newCount = num + 1;
  handleChangeNum(newCount);
};

const handleDecrement = () => {
  if (num > 1) {
    const newCount = num - 1;
    handleChangeNum(newCount);
  }
};


  const handleDeleteItem = async () => {
    const updatedProducts = cart.products.filter(pid => pid !== id);
    try {
      if (updatedProducts.length === 0) {
        await client.graphql({
          query: deleteCart,
          variables: { input: { id: cart.id } }
        });
      } else {
        const newCounts = updatedProducts.reduce((acc, pid) => {
          acc[pid] = (acc[pid] || 0) + 1;
          return acc;
        }, {});

        const total = await computeCartTotal(newCounts);
        await client.graphql({
          query: updateCart,
          variables: {
            input: {
              id: cart.id,
              products: updatedProducts,
              total: String(total)
            }
          }
        });
      }
      setRefresh(prev => !prev);
    } catch (error) {
      const errorMsg = error.errors?.[0]?.message || JSON.stringify(error);
      setError(errorMsg);
      onOpen();
    }
  };

  return (
    <div key={id} style={{ margin: 12 }}>
      {lod ? (
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <img src='/images/loader.gif' style={{ width: 30, height: 30, objectFit:'contain' }} />
        </div>
      ) : post && (
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex' }}>
          {
            file===null?(<div className="my-4 flex items-center justify-center">
      <img
        src="/images/loader.gif"
        className='object-contain' 
        alt="Loading..."
        style={{width:30 , height:30}}
      />
    </div>):(<img src={file} className="w-24 h-24 rounded-md object-fill" style={{ marginRight: 12 }} />)
          }
            
            <div>
              <p style={{ fontWeight: 'bold', fontSize: 16 }}>R{post.price} | {post.name}</p>
            <div className='my-2'>
                <button className='hover:opacity-40' onClick={handleDeleteItem}>
                  <p className='' style={{ fontWeight: 'bold', opacity: 0.5 }}>Delete item</p>
                </button>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
  <p style={{ marginRight: 12 }}>Qty</p>
  
  <button
    onClick={handleDecrement}
    style={{
      border: 'none',
      background: 'transparent',
      fontSize: 18,
      padding: '4px 12px',
      cursor: 'pointer'
    }}
  >−</button>

  <span style={{ minWidth: 24, textAlign: 'center' }}>{num}</span>

  <button
    onClick={handleIncrement}
    style={{
      border: 'none',
      background: 'transparent',
      fontSize: 18,
      padding: '4px 12px',
      cursor: 'pointer'
    }}
  >+</button>
</div>

              {
                post.tag === "Clothing" ? (<>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {post.sizes.map((size) => (
                    <label key={size} className="checkbox-wrapper">
                      <input
                        type="checkbox"
                        value={size}
                       checked={sise.includes(size)}
                       onChange={() => toggleSizeCheckbox(id, size)}
                      />
                      <span className="custom-checkbox" />
                      {size}
                    </label>
                  ))}
                </div>

                <style jsx>{`
                  .checkbox-wrapper {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    cursor: pointer;
                    position: relative;
                    font-size: 14px;
                    user-select: none;
                  }
                  .checkbox-wrapper input[type='checkbox'] {
                    display: none;
                  }
                  .custom-checkbox {
                    width: 18px;
                    height: 18px;
                    border: 2px solid #000;
                    border-radius: 4px;
                    display: inline-block;
                    position: relative;
                    background: white;
                    transition: background 0.2s ease;
                  }
                  .checkbox-wrapper input[type='checkbox']:checked + .custom-checkbox {
                    background-color: #000;
                  }
                  .checkbox-wrapper input[type='checkbox']:checked + .custom-checkbox::after {
                    content: '';
                    position: absolute;
                    top: 2px;
                    left: 4px;
                    width: 6px;
                    height: 10px;
                    border: solid white;
                    border-width: 0 2px 2px 0;
                    transform: rotate(45deg);
                  }
                `}</style>
              </>):(<>
                <p>Select phone models for your {num} cases.</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {post.sizes.map((size) => (
                    <label key={size} className="checkbox-wrapper">
                      <input
                        type="checkbox"
                        value={size}
                        checked={sise.includes(size)}
                        onChange={() => toggleSizeCheckbox(size)}
                      />
                      <span className="custom-checkbox" />
                      {size}
                    </label>
                  ))}
                </div>

                <style jsx>{`
                  .checkbox-wrapper {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    cursor: pointer;
                    position: relative;
                    font-size: 14px;
                    user-select: none;
                  }
                  .checkbox-wrapper input[type='checkbox'] {
                    display: none;
                  }
                  .custom-checkbox {
                    width: 18px;
                    height: 18px;
                    border: 2px solid #000;
                    border-radius: 4px;
                    display: inline-block;
                    position: relative;
                    background: white;
                    transition: background 0.2s ease;
                  }
                  .checkbox-wrapper input[type='checkbox']:checked + .custom-checkbox {
                    background-color: #000;
                  }
                  .checkbox-wrapper input[type='checkbox']:checked + .custom-checkbox::after {
                    content: '';
                    position: absolute;
                    top: 2px;
                    left: 4px;
                    width: 6px;
                    height: 10px;
                    border: solid white;
                    border-width: 0 2px 2px 0;
                    transform: rotate(45deg);
                  }
                `}</style>
              </>)
              }
              
            
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
