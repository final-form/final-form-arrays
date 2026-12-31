import { createForm } from 'final-form'
import insert from './insert'
import unshift from './unshift'

describe('inserting a row at a touched field (#112)', () => {
  it.each([0, 1])('resets the new row at index %i', (index) => {
    const form = createForm<any>({
      onSubmit: jest.fn(),
      initialValues: { rows: [{ label: 'a' }, { label: 'b' }] },
      mutators: { insert, unshift }
    })
    const name = `rows[${index}].label`
    form.registerField('rows', jest.fn(), {})
    form.registerField(name, jest.fn(), { touched: true, value: true })
    form.focus(name)
    form.blur(name)
    expect(form.getFieldState(name)?.touched).toBe(true)

    if (index === 0) {
      form.mutators.unshift('rows', { label: '' })
    } else {
      form.mutators.insert('rows', index, { label: '' })
    }

    expect(form.getFieldState(name)).toMatchObject({
      touched: false,
      value: ''
    })
    form.change(name, 'new')
    expect(form.getFieldState(name)?.touched).toBe(false)
  })
})
