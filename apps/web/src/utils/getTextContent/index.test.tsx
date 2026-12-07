import React from 'react'
import { ViewDetailsContent } from '@devopness/ui-react'

import { getTextContent } from '.'

describe('getTextContent', () => {
  // Test handling of falsy values
  describe('handles falsy values', () => {
    it('returns empty string for null', () => {
      expect(getTextContent(null)).toBe('')
    })

    it('returns empty string for undefined', () => {
      expect(getTextContent(undefined)).toBe('')
    })

    it('returns empty string for empty string', () => {
      expect(getTextContent('')).toBe('')
    })
  })

  // Test handling of primitive values
  describe('handles primitive values', () => {
    it('returns string as-is', () => {
      expect(getTextContent('Hello World')).toBe('Hello World')
    })

    it('converts number to string', () => {
      expect(getTextContent(42)).toBe('42')
      expect(getTextContent(3.14)).toBe('3.14')
      expect(getTextContent(-10)).toBe('-10')
    })
  })

  // Test handling of React elements
  describe('handles React elements', () => {
    it('extracts text from simple elements', () => {
      const element = <div>Simple Text</div>
      expect(getTextContent(element)).toBe('Simple Text')
    })

    it('extracts text from nested elements', () => {
      const element = (
        <div>
          <span>Hello</span> <strong>World</strong>
        </div>
      )
      expect(getTextContent(element)).toBe('Hello World')
    })

    it('handles elements with mixed content', () => {
      const element = (
        <div>
          Text with <strong>bold</strong> and <em>italic</em> parts
        </div>
      )
      expect(getTextContent(element)).toBe('Text with bold and italic parts')
    })

    it('handles elements with numbers', () => {
      const element = (
        <div>
          Count: <span>{42}</span>
        </div>
      )
      expect(getTextContent(element)).toBe('Count: 42')
    })

    it('handles elements with falsy values', () => {
      const element = <div>{false}</div>
      expect(getTextContent(element)).toBe('false')

      const numberElement = <div>{0}</div>
      expect(getTextContent(numberElement)).toBe('0')
    })

    it('handles elements with no children and defined value', () => {
      const element = (
        <ViewDetailsContent
          label="Test"
          value="Test"
        />
      )

      expect(getTextContent(element)).toBe('Test')

      const inputElement = <input value="Test" />

      expect(getTextContent(inputElement)).toBe('Test')
    })
  })

  // Test handling of arrays and fragments
  describe('handles arrays and fragments', () => {
    it('extracts text from array of elements', () => {
      const elements = [
        <span key="1">First</span>,
        <span key="2">Second</span>,
        <span key="3">Third</span>,
      ]
      expect(getTextContent(elements)).toBe('FirstSecondThird')
    })

    it('handles React fragments', () => {
      const element = (
        <>
          <div>Part 1</div>
          <div>Part 2</div>
        </>
      )
      expect(getTextContent(element)).toBe('Part 1Part 2')
    })
  })
})
