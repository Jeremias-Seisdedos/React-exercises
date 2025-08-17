/*
Implementa un formulario con:

Validación en tiempo real.
Manejo de errores.
Estados de carga.
Envío de datos.
*/ 

import  React, {useState, useEffect} from 'react';

interface FormData
{   
    
    name?: string;
    username: string;
    email: string;
    age?: number ;
    password: string;
    confirmPassword: string;

}

interface FormErrors
{
    name?: string;
    username?: string;
    email?: string;
    age?: string;
    password?: string;
    confirmPassword?: string;
}

export function Form()
{
    const cleanForm=()=>
    {
        return {
            name: '',
            username: '',
            email: '',
            age: undefined,
            password: '',
            confirmPassword: ''
        };
    }

    const [form,setForm] = useState<FormData>(cleanForm);
    const [error,setError] = useState<FormErrors>({});
    const [loading, setLoading] = useState(false);


    const validatePassword = (password:string) =>
    {
        const required = /^[A-Z][A-Za-z0-9_]{7,}$/;
        return required.test(password);
    }

    const validateEmail = (email:string) =>
    {
        const required = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return required.test(email);
    }

    const validateAge = (age?: number) =>
    {
        if (age === undefined)
            return true;
        return age >= 0;
    }

    const validateForm = () => {
    const newErrors: FormErrors = {};
    if (form.email && !validateEmail(form.email)) {
        newErrors.email = 'Invalid email format';
    }
    if (form.age !== undefined && !validateAge(form.age)) {
        newErrors.age = 'Invalid age';
    }
    if (form.password && !validatePassword(form.password)) {
        newErrors.password = 'Invalid password format';
    }
    if (form.password && form.confirmPassword && form.password !== form.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
    }
    if (form.username && form.username.length < 3) {
        newErrors.username = 'Username too short';
    }
    setError(newErrors);
    return Object.keys(newErrors).length === 0;
};

    
    useEffect(() => {
        validateForm();
    }, [form]);

    const handleSubmit = async (event: React.FormEvent) =>
    {
        event.preventDefault();
        if (!validateForm()) return;
        try 
        {
            setLoading(true);
            await new Promise(res => setTimeout(res, 1000));
            console.log('Form submitted:', form);
            setForm(cleanForm());
        } 
        catch (error) {
            console.error('Error submitting form:', error);
        } finally {
            setLoading(false);
        }
    }


    return (
        <div className='Form-Validator'>
            <form onSubmit={handleSubmit}>
                <h1>Formulary</h1>
                <label htmlFor='name'>Name:</label>
                <input className='Input-Form' id='name' placeholder='Name' onChange={(e)=> setForm ( {...form, name: e.target.value}) } />
                {error.name && <span className='error'>{error.name}</span>}
                
                <label htmlFor='username'>Username:</label>
                <input className='Input-Form' required id='username' placeholder='Username'  onChange={(e)=> setForm ( {...form, username: e.target.value}) } />
                {error.username && <span className='error'>{error.username}</span>}

                <label htmlFor='email'>Email:</label>
                <input id='email' className='Input-Form' required  placeholder='Email'  onChange={(e)=> setForm ( {...form, email: e.target.value}) } />
                {error.email && <span className='error'>{error.email}</span>}

                <label htmlFor='age'>Age:</label>
                <input id='age' className='Input-Form' type='number' placeholder='Age' onChange={(e)=> setForm ( {...form, age: e.target.value ? parseInt(e.target.value) : undefined}) } />
                {error.age && <span className='error'>{error.age}</span>}

                <label htmlFor='password'>Password:</label>
                <input id='password' className='Input-Form' required type='password' placeholder='Password' onChange={(e)=> setForm ( {...form, password: e.target.value}) } />
                {error.password && <span className='error'>{error.password}</span>}

                <label htmlFor='confirmPassword'>Confirm Password:</label>
                <input id='confirmPassword'  className='Input-Form' type='password' placeholder='Confirm Password' required onChange={(e)=> setForm ( {...form, confirmPassword: e.target.value}) } />
                {error.confirmPassword && <span className='error'>{error.confirmPassword}</span>}

                <button type='submit' disabled={loading}>
                    {loading ? 'Submitting...' : 'Submit'}
                </button>
            </form>
        </div>
    );
}

