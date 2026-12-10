import { createContext, useContext } from 'react'

/** `openEnquiry({ service, message })` opens the contact pop-up from anywhere. */
export const EnquiryContext = createContext({ openEnquiry: () => {} })

export const useEnquiry = () => useContext(EnquiryContext)
