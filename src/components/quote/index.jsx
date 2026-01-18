import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchRandomQuote } from '../../redux/slices/quoteSlice'
import styles from './styles.module.css'

function Quote() {
  const dispatch = useDispatch()
  const { text, author, status, error } = useSelector((state) => state.quote)

  useEffect(() => {
    dispatch(fetchRandomQuote())
  }, [dispatch])

  return (
    <div className={styles.quoteBox}>
      {status === 'loading' && <p>Loading...</p>}
      {status === 'failed' && <p>{error}</p>}

      {status === 'succeeded' && (
        <>
          <p className={styles.text}>"{text}"</p>
          <p className={styles.author}>— {author}</p>
        </>
      )}

      <button
        className={styles.button}
        onClick={() => dispatch(fetchRandomQuote())}
      >
        New Quote
      </button>
    </div>
  )
}

export default Quote
