import bcrypt from 'bcrypt';
import { supabaseAdmin } from '../config/database.js';
import { generateToken } from '../utils/jwt.js';
import createError from 'http-errors';

export const register = async (req, res, next) => {
  try {
    const { email, password, full_name, gender, mobile_no, signup_type = 'e' } = req.body;

    const { data: existingUser } = await supabaseAdmin
      .from('users')
      .select('id')
      .eq('email', email)
      .maybeSingle();

    if (existingUser) {
      throw createError(400, 'Email already registered');
    }

    const { data: existingMobile } = await supabaseAdmin
      .from('users')
      .select('id')
      .eq('mobile_no', mobile_no)
      .maybeSingle();

    if (existingMobile) {
      throw createError(400, 'Mobile number already registered');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const { data: newUser, error: insertError } = await supabaseAdmin
      .from('users')
      .insert([
        {
          email,
          password: hashedPassword,
          full_name,
          gender,
          mobile_no,
          signup_type,
          is_mobile_verified: false,
          is_email_verified: false
        }
      ])
      .select()
      .single();

    if (insertError) {
      throw createError(500, 'Failed to create user');
    }

    const token = generateToken(newUser.id, newUser.email);

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        user_id: newUser.id,
        email: newUser.email,
        full_name: newUser.full_name,
        token
      }
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const { data: user, error } = await supabaseAdmin
      .from('users')
      .select('*')
      .eq('email', email)
      .maybeSingle();

    if (!user || error) {
      throw createError(401, 'Invalid email or password');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      throw createError(401, 'Invalid email or password');
    }

    const token = generateToken(user.id, user.email);

    res.json({
      success: true,
      message: 'Login successful',
      data: {
        user_id: user.id,
        email: user.email,
        full_name: user.full_name,
        token
      }
    });
  } catch (error) {
    next(error);
  }
};

export const verifyMobile = async (req, res, next) => {
  try {
    const { user_id } = req.body;

    const { error } = await supabaseAdmin
      .from('users')
      .update({ is_mobile_verified: true })
      .eq('id', user_id);

    if (error) {
      throw createError(500, 'Failed to verify mobile');
    }

    res.json({
      success: true,
      message: 'Mobile verified successfully'
    });
  } catch (error) {
    next(error);
  }
};

export const verifyEmail = async (req, res, next) => {
  try {
    const { user_id } = req.body;

    const { error } = await supabaseAdmin
      .from('users')
      .update({ is_email_verified: true })
      .eq('id', user_id);

    if (error) {
      throw createError(500, 'Failed to verify email');
    }

    res.json({
      success: true,
      message: 'Email verified successfully'
    });
  } catch (error) {
    next(error);
  }
};

export const getProfile = async (req, res, next) => {
  try {
    const { data: user, error } = await supabaseAdmin
      .from('users')
      .select('id, email, full_name, gender, mobile_no, is_mobile_verified, is_email_verified, created_at')
      .eq('id', req.user.userId)
      .single();

    if (error || !user) {
      throw createError(404, 'User not found');
    }

    res.json({
      success: true,
      data: user
    });
  } catch (error) {
    next(error);
  }
};
